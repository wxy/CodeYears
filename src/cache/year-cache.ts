import { browserCalendarDate } from "../data/calendar-date";
import { PARSER_VERSION } from "../data/parse-year";
import type { ContributionYear } from "../data/types";
import type { CacheViewer, YearCacheRecord, YearCacheScope } from "./types";

// v1/v2 仅按用户名区分登录账号，旧记录只能清除，不能迁移为已确认的身份。
const SCHEMA_VERSION = 3;
const DAY_MS = 86_400_000;

/** 同一份已校验年度数据的磁盘缓存与页内画面共用到期时间。 */
export function yearCacheExpiresAt(value: ContributionYear): number {
  const fetchedAt = new Date(value.fetchedAt);
  if (value.year !== fetchedAt.getFullYear()) return fetchedAt.getTime() + 30 * DAY_MS;
  return Math.min(fetchedAt.getTime() + 3_600_000, new Date(fetchedAt.getFullYear(), fetchedAt.getMonth(), fetchedAt.getDate() + 1).getTime());
}

function profilePrefix(viewer: CacheViewer, profileLogin: string, version: number): string {
  const identity = viewer.kind === "signed-out" ? "signed-out" :
    version === SCHEMA_VERSION ? `id:${viewer.id}` : `user:${viewer.login.toLowerCase()}`;
  return `codeyears:year:${version}:${identity}:${profileLogin.toLowerCase()}:`;
}

export function yearCacheKey(scope: YearCacheScope): string {
  return `${profilePrefix(scope.viewer, scope.profileLogin, SCHEMA_VERSION)}${scope.year}`;
}

/** 持久化数据只在读取边界校验；缺失、旧版本、损坏或过期均视为未命中。 */
function decode(raw: unknown, scope: YearCacheScope, now: Date): ContributionYear | undefined {
  if (!raw || typeof raw !== "object") return;
  const record = raw as YearCacheRecord;
  const savedScope = record.scope;
  const value = record.value;
  if (record.schemaVersion !== SCHEMA_VERSION || !savedScope || typeof savedScope !== "object" ||
      typeof savedScope.profileLogin !== "string" || savedScope.year !== scope.year ||
      !savedScope.viewer || typeof savedScope.viewer !== "object") return;
  if (savedScope.profileLogin.toLowerCase() !== scope.profileLogin.toLowerCase()) return;
  // 同一账号改名后访问原用户名时，原先的本人视角已变成公开视角。
  const viewer = savedScope.viewer;
  if (scope.viewer.kind === "signed-out") {
    if (viewer.kind !== "signed-out") return;
  } else if (viewer.kind !== "authenticated" || viewer.id !== scope.viewer.id ||
      typeof viewer.login !== "string" || viewer.login.toLowerCase() !== scope.viewer.login.toLowerCase()) return;
  if (!value || typeof value !== "object" ||
      typeof value.profileLogin !== "string" || value.profileLogin.toLowerCase() !== scope.profileLogin.toLowerCase() ||
      value.year !== scope.year || value.parserVersion !== PARSER_VERSION || typeof value.fetchedAt !== "string" ||
      !Array.isArray(value.days) || value.days.length < 1 || value.days.length > 366) return;

  const fetchedAt = new Date(value.fetchedAt);
  const age = now.getTime() - fetchedAt.getTime();
  const fetchedDuringYear = value.year === fetchedAt.getFullYear();
  if (!Number.isFinite(age) || age < 0 || now.getTime() >= yearCacheExpiresAt(value)) return;
  const start = Date.UTC(value.year, 0, 1);
  for (let index = 0; index < value.days.length; index++) {
    const day = value.days[index];
    if (!day || typeof day !== "object" || day.date !== new Date(start + index * DAY_MS).toISOString().slice(0, 10) ||
        !Number.isSafeInteger(day.count) || day.count < 0) return;
  }
  const end = value.days.at(-1)!.date;
  const minimumEnd = fetchedDuringYear ? browserCalendarDate(fetchedAt) : `${value.year}-12-31`;
  if (end < minimumEnd || end > `${value.year}-12-31`) return;
  return value;
}

export async function readYearCaches(scopes: readonly YearCacheScope[]): Promise<ContributionYear[]> {
  const stored = await chrome.storage.local.get(scopes.map(yearCacheKey));
  const now = new Date();
  return scopes.flatMap(scope => decode(stored[yearCacheKey(scope)], scope, now) ?? []);
}

export async function writeYearCache(scope: YearCacheScope, value: ContributionYear): Promise<void> {
  const record: YearCacheRecord = { schemaVersion: SCHEMA_VERSION, scope, value };
  await chrome.storage.local.set({ [yearCacheKey(scope)]: record });
}

export async function clearProfileCache(viewer: CacheViewer, profileLogin: string): Promise<void> {
  const prefixes = [1, 2, SCHEMA_VERSION].map(version => profilePrefix(viewer, profileLogin, version));
  const names = (await chrome.storage.local.getKeys()).filter(name => prefixes.some(prefix => name.startsWith(prefix)));
  if (names.length) await chrome.storage.local.remove(names);
}
