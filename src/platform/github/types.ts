import type { CacheViewer, ViewerIdentity } from "../../cache/types";

export function isGitHubLogin(value: unknown): value is string {
  return typeof value === 'string' && /^[a-z0-9](?:[a-z0-9]|-(?=[a-z0-9])){0,38}$/i.test(value);
}

/** 主页所有者与登录访问者是两个独立身份。 */
export interface GitHubPageContext {
  readonly profileLogin: string;
  readonly viewer:
    | { readonly state: "known"; readonly identity: ViewerIdentity }
    | { readonly state: "unknown" };
}

export function isProfileOwner(context: GitHubPageContext): boolean {
  return context.viewer.state === 'known' && context.viewer.identity.kind === 'authenticated' &&
    context.viewer.identity.login.toLowerCase() === context.profileLogin.toLowerCase();
}

export function cacheViewer({ viewer }: GitHubPageContext): CacheViewer | undefined {
  if (viewer.state === "unknown") return;
  const identity = viewer.identity;
  if (identity.kind === "signed-out") return identity;
  if (identity.id) return { ...identity, id: identity.id };
}
