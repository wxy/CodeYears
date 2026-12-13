# CodeYears 1.0.1 商店更新说明

## 上传交接

沿用[现有 Chrome 商店条目](https://chromewebstore.google.com/detail/codeyears/mhbphbpbjbndjhodbdmijdopidhcibia)。由维护者在审阅后提交。本次没有上传、送审或更改商店配置。

- 上传文件为 `codeyears-1.0.1-city.zip`，共 24,606,528 字节。`.zip.sha256` 文件仅用于校验。
- SHA-256 为 `b87abb01c5abf02c563987a467432d852b10d7d970858418267ba702634e430a`。
- 名称和简短说明可沿用。商店图标请使用本次的 [128 × 128 透明 PNG](../../../public/icons/codeyears-128.png)，与包内图标一致。以下两段可分别放在原[英文和简体中文详细说明](../city-1.0.0/store-listing.md)的开头。1.0.0 素材包中的全景图未展示本次的罗盘、透明图标、分区年份和信箱。本次未重拍商店宣传图。
- 权限和自动运行域名未增加。合入后确认条目的隐私政策链接指向已更新的[隐私说明](../../../PRIVACY.md)，核对后台对本地账号标识的披露，包括用户手动输入的主页用户名及其用途。

## English

```text
What's new in CodeYears 1.0.1

Change the City tab, graph style and language from any page. Save your GitHub username on this device to open your profile in a new tab with one click. You can edit or remove the shortcut at any time.

Explore long histories with fewer requests. Select six or more years for a full view with district dates. In smaller cities, the map can zoom in on the first few buildings. Red mailboxes mark public repositories. The legend pairs each daily count range with a building or landscape.

The four points of the white compass rose line up with the roads. The longest tip points north. It hides with the map credit after five seconds of inactivity. The extension icon now has a transparent background. Road signs have smoother edges at a distance and stay in view as you move between them with the keyboard. Narrow windows leave more room for the city, and miniature buildings overlap less.

Account changes and cache clearing are handled more reliably across tabs. Cancel also stops repository requests. When GitHub lists only some activities, the summary shows the number CodeYears could verify, such as “≥2 PRs”.

No additional extension permissions are required.
```

## 简体中文

```text
CodeYears 1.0.1 更新

在任意页面都能调整城市页签、贡献图样式和语言。在弹窗中保存 GitHub 用户名后，即可一键在新标签页打开自己的主页。用户名仅保存在本机，随时可以修改或移除。

查看多年历史时，请求更少。选择六年或更长范围，城市会自动展示全景，并标出各区的年份。小城只有几栋楼时，镜头会主动拉近。民居前的红漆信箱标出公开仓库。图例逐行展示每日贡献数和对应的建筑或地块。

纯白罗盘的四个尖角与出城直路对齐，最长的一角指北。停止操作 5 秒后，罗盘与左下角署名一起收起。缩小地图时，路牌边缘更平滑。扩展图标也换上了透明背景。用键盘切换路牌时，地图会跟随焦点移动。窄窗为城市留出更多空间，微缩图中的楼顶也更少遮住相邻日期。

改进了账号切换和跨标签清除缓存的处理。取消读取也会停止仓库请求。当 GitHub 只列出部分活动时，摘要会用「≥2 个 PR」等形式标明已确认的数量。

本次更新没有新增扩展权限。
```

## 审核备注补充

可配合[未登录验证步骤](../city-1.0.0/review-notes.md)使用。下面的说明针对 1.0.1 的本地记录变更。

```text
On any tab, open the extension and change the display settings. Optionally enter wxy under My GitHub profile, save, then click Open profile. The username stays in local extension storage until edited, removed or uninstalled. Saving only checks the format. It does not request a profile or determine the signed-in visitor. Use Edit to remove the shortcut.

On https://github.com/wxy while signed out, enable Show City tab and click Open City in the popup. Use More to view the legend or clear the yearly cache. Select Reload city to fetch the years again.

CodeYears stores annual contribution counts in local extension storage. For signed-in visitors, the extension checks the GitHub account ID and login to prevent reuse after a rename or reassignment. If the ID is unavailable, it skips the yearly cache. A signed-in visitor's own profile can include private contribution counts visible to that session. Other profiles use public data. No separate account, token or CodeYears server is required.
```
