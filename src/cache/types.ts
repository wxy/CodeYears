import type { ContributionYear } from "../data/types";

/** 用户名可用于在线核对。只有稳定的访问者 ID 才能用于已登录缓存。 */
export type ViewerIdentity =
  | { readonly kind: "authenticated"; readonly login: string; readonly id?: string }
  | { readonly kind: "signed-out" };

export type CacheViewer = Required<ViewerIdentity>;

export interface YearCacheScope {
  readonly viewer: CacheViewer;
  readonly profileLogin: string;
  readonly year: number;
}

export interface YearCacheRecord {
  readonly schemaVersion: number;
  readonly scope: YearCacheScope;
  readonly value: ContributionYear;
}
