import { assembleContributionHistory, type ContributionHistory } from "../../data/history";
import type { ContributionYear } from "../../data/types";
import { confirmViewer, ensureCurrent } from "./load-year";
import { fetchContributionYear } from "./probe";
import { readYearCaches, writeYearCache, yearCacheExpiresAt } from "../../cache/year-cache";
import { cacheViewer, isProfileOwner, type GitHubPageContext } from "./types";

export interface HistoryLoadProgress {
  readonly years: readonly number[];
  readonly warnings: readonly string[];
  readonly history: ContributionHistory;
  readonly expiresAt: number;
}

/** 整批读取本地记录。本人历史按每批至多两个源年核对会话，公开日历仍随到随画。 */
export async function loadContributionHistory(
  context: GitHubPageContext,
  expectedYears: readonly number[],
  forceRefresh: boolean,
  signal: AbortSignal,
  currentContext: () => GitHubPageContext,
  onProgress?: (progress: HistoryLoadProgress) => void,
): Promise<ContributionHistory> {
  const years = [...expectedYears].sort((a, b) => a - b);
  const records: ContributionYear[] = [];
  let history = assembleContributionHistory(context.profileLogin, years, records);
  const { profileLogin } = context;
  const owner = isProfileOwner(context), viewer = cacheViewer(context);
  const stop = new AbortController(), pending = AbortSignal.any([signal, stop.signal]);
  const warnings = new Set<string>();
  const verify = async () => {
    ensureCurrent(context, pending, currentContext);
    if (owner) {
      await confirmViewer(context, pending);
      ensureCurrent(context, pending, currentContext);
    }
  };
  const publish = (batch: ContributionYear[]) => {
    records.push(...batch);
    history = assembleContributionHistory(profileLogin, years, records);
    onProgress?.({ years: batch.map(value => value.year), warnings: [...warnings], history,
      expiresAt: Math.min(...batch.map(yearCacheExpiresAt)) });
  };

  await verify();
  if (viewer && !forceRefresh) {
    let cached: ContributionYear[] = [];
    try { cached = await readYearCaches(years.map(year => ({ viewer, profileLogin, year }))); }
    catch { warnings.add("缓存读取失败，本次改为联网获取。"); }
    if (cached.length) {
      await verify();
      publish(cached);
    }
  }

  // 上一批结束时的身份核对也是下一批的起点。验证通过之前不写缓存、不发布快照。
  const missing = history.missingYears;
  let next = 0;
  const read = async () => {
    while (next < missing.length) {
      ensureCurrent(context, pending, currentContext);
      const batch = missing.slice(next, next + (owner ? 2 : 1));
      next += batch.length;
      const values = await Promise.all(batch.map(async year => (await fetchContributionYear(context, year, pending)).value));
      await verify();
      if (viewer) {
        try {
          await Promise.all(values.map(value => writeYearCache({ viewer, profileLogin, year: value.year }, value)));
        } catch { warnings.add("已取得真实数据，但缓存写入失败；本次结果仅保留在页面中。"); }
      }
      ensureCurrent(context, pending, currentContext);
      publish(values);
    }
  };
  try {
    if (owner) await read();
    else await Promise.all([read(), read()]);
  } catch (error) { stop.abort(); throw error; }
  pending.throwIfAborted();
  return history;
}
