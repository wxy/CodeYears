import { clearProfileCache } from "../../cache/year-cache";
import { cacheViewer, type GitHubPageContext } from "./types";
import { readLivePageContext } from "./probe";

export function sameContext(left: GitHubPageContext, right: GitHubPageContext): boolean {
  const identity = (context: GitHubPageContext) => context.viewer.state === "unknown" ? "unknown" :
    context.viewer.identity.kind === "signed-out" ? "signed-out" : `user:${context.viewer.identity.login.toLowerCase()}:${context.viewer.identity.id ?? ""}`;
  return left.profileLogin.toLowerCase() === right.profileLogin.toLowerCase() && identity(left) === identity(right);
}

export class ViewerChangedError extends Error {}

export function ensureCurrent(context: GitHubPageContext, signal: AbortSignal, currentContext: () => GitHubPageContext): void {
  signal.throwIfAborted();
  if (!sameContext(context, currentContext())) throw new ViewerChangedError("主页或访问者身份已改变，请刷新页面后重新打开诊断。");
}

export async function confirmViewer(context: GitHubPageContext, signal: AbortSignal): Promise<void> {
  const live = await readLivePageContext(context.profileLogin, signal);
  const message = "当前 GitHub 会话身份无法确认或已经改变；未使用旧缓存，请刷新页面后重试。";
  if (live.viewer.state === "unknown") throw new Error(message);
  if (!sameContext(context, live)) throw new ViewerChangedError(message);
}

export async function clearContributionCache(context: GitHubPageContext, signal: AbortSignal,
  currentContext: () => GitHubPageContext): Promise<void> {
  ensureCurrent(context, signal, currentContext);
  const viewer = cacheViewer(context);
  if (!viewer) throw new Error("身份未识别，无法选择要清除的缓存作用域。");
  await confirmViewer(context, signal);
  ensureCurrent(context, signal, currentContext);
  await clearProfileCache(viewer, context.profileLogin);
}
