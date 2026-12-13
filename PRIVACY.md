# CodeYears 隐私说明

[English privacy policy](#codeyears-privacy-policy)

更新于 2026-12-13。本说明适用于随附此文件的扩展构建。

CodeYears 在 GitHub 个人页把每日贡献绘成城市。扩展免费，无需 GitHub Token、独立账号或后台服务。

## 主页快捷方式

你可以在弹窗的「我的 GitHub 主页」中填写用户名。扩展只把它保存在当前浏览器的本地扩展存储里。保存时只检查格式，不会查询 GitHub 或上传用户名。点击「打开主页」后，浏览器才会在新标签页访问填写的 GitHub 主页。

这个用户名仅用于生成链接。扩展不会用它判断登录身份或选择贡献缓存。点击「编辑」可以修改用户名或移除快捷方式。清除年度贡献缓存会保留快捷方式，卸载扩展会删除它。

## 更新提醒

升级后，扩展在本机记录待查看的版本号，在工具栏图标上显示金色圆点。确认看过后删除这个版本号。说明和图标都随扩展提供，显示提醒无需联网。点击设置底部的版本号可再次查看。

## 什么时候读取数据

默认的「大规模城市」模式在个人页先显示 GitHub 原生贡献图。点击「城市」页签、弹窗里的打开城市按钮或带 `#codeyears-city` 的链接后，才载入城市并读取历史贡献。旧的 `#codeyears-town` 链接也能在该模式下打开城市。

「微缩城市」使用当前日历已经显示的日期和颜色档位。档位用于决定建筑样式，精确数量仍由 GitHub 原生日期提示提供。扩展在此模式下不会请求历史或活动，也不把这张日历写入缓存。

- **查看自己的主页。** 扩展核对当前 GitHub 登录身份，以该会话读取 GitHub 实际提供的年度日历和建筑活动。合计可包含你本人有权看到的私有贡献。组织的访问和 SSO 设置仍由 GitHub 决定。
- **查看其他人的主页、退出登录或身份不明。** 年度和活动请求均不携带登录凭据。城市只呈现匿名访客可以看到的内容，其中可能包含对方主动公开的匿名私有贡献数。公开日历不可用时会提示。
- **日期与项目。** 默认选取最近三个可用年份，按完整周组织，并可能读取相邻公历年。总数旁显示实际数据覆盖的日期。悬停、点选或通过键盘选中建筑，会显示其成员日期与实际合计，并按成员日读取 GitHub 可见的活动片段，补充仓库名称、提交、PR、评审或 Issue 摘要。扩展不查询仓库文件、PR 正文、提交说明或具体标题，不从颜色或每日合计推断项目。若所选日期包含主页最早可用公历年中有贡献的第一天，扩展在读到该年日历时核对当天活动。活动明确有加入 GitHub 记录时，该日首次入画就使用注册纪念塔。

贡献请求只发往 GitHub 同源页面。网页结构和语言会影响解析。扩展不通过 Cookie API 读取凭据，不收集邮箱或密码，也没有遥测、广告或分析服务。

打开大规模城市时，扩展另向 GitHub 公开 REST 接口 `api.github.com` 匿名读取当前主页账号拥有的公开仓库。扩展只使用仓库名称和 UTC 创建日期，按所选公历年份在环外住宅中显示。这项请求不携带会话凭据或 Token，结果只在当前主页的扩展面板内复用。仓库创建日期不参与贡献计数。

## 本地贡献缓存与删除

年度日期、数量、抓取时间和格式版本保存在当前设备的扩展本地存储中，按访问者、主页和年份隔离。已登录记录包含 GitHub 页面标明的访问者账号 ID 和登录名，读取时同时核对账号 ID 和登录名，防止账号改名或旧用户名易主后混用旧记录。退出登录后使用独立的公开缓存。访问者身份未知或已登录却缺少稳定账号 ID 时不读写年度缓存，也不复用旧画面。1.0.1 不读取旧版的年度记录。完整 HTML 不进入缓存。

当年快照最多复用一小时，跨本地日期失效；重新读取的历史年度最多复用三十天。过期记录可能留在存储中，直到覆盖或清除。选“更多 → 清除年度贡献缓存”可删除当前账号 ID 或匿名访客在此主页的年度记录，同时删除匹配的旧版记录。其他标签页下次打开相同城市时会重新读取。无法确认缓存身份时，该按钮停用，也可以通过移除扩展删除所有本地记录。“刷新所选年份”会重新请求数据。语言、城市页签显隐和贡献图样式偏好单独保存在本机。

建筑活动详情在页面内存中最多复用五分钟。切回原图会隐藏城市和摘要。切换浏览器标签页时，公开城市保留画面，本人城市暂时隐藏。恢复本人城市之前会重新核对会话，暂时无法核对时保持隐藏，确认换号时丢弃旧画面。离开页面会释放场景及详情。部分详情查询失败时本地控制台可能记录失败原因和处理条数，不记录访问者、仓库名、完整响应或凭据。

## 出口、组织广告牌与返程

进入城市时，扩展从当前 GitHub 主页的 Bio 读取由页面标为个人的账号链接，跳过本人并去重。按出现顺序填入所选年份范围内可用的出城路牌。点击出口会前往该账号的 GitHub 主页并打开城市。

组织广告牌取自当前页面显示的 Organizations 列表、Bio 和资料栏中的组织链接。同一组织只展示一次。图标复用页面已经加载的头像，缺少头像时用账号缩写。点击广告牌会打开组织的 GitHub 主页。广告牌按可用路段布置，最多展示 16 个组织。其余组织仍可从 GitHub 原资料栏访问。这项功能只读取眼前的页面，不查询账号类型、关注列表或组织成员，也不额外下载头像。账号和头像只在本次页面内使用。

车流密度使用当前主页已显示的粉丝数和关注数，仅在当前页面计算静态车辆装饰。

新版已移除手动编辑和 Chrome 路牌同步。生成路牌时只使用当前主页，旧配置保留原值。

返程记录只保存在 GitHub 同源的当前标签页会话存储中，包含访问者作用域、当前目的地及途经的 GitHub 用户名。它随标签页会话管理，不占用城市的路牌位置。浏览器恢复标签页时可能恢复该会话。身份无法识别时跳过记录，仍可前往目的地。

## 权限与图片

- `storage` 用于本地年度贡献缓存、界面语言、城市页签显隐、贡献图样式、可选的主页快捷方式和待查看的版本号。
- `activeTab` 和 `scripting` 用于从工具栏快捷打开当前标签的扩展入口。自动入口仅声明 `https://github.com/*`。
- 脚本及城市素材随包提供。原生右键菜单可以保存或复制画布，图片可能反映你本人可见的贡献。若浏览器限制将某个跨域组织头像导出，保存的城市图片在对应牌面使用组织账号缩写。扩展不自动上传图片。

如需报告问题，可通过 [GitHub 联系维护者](https://github.com/wxy/CodeYears/issues)。请勿在公开问题中粘贴私有活动、凭据或完整缓存。

---

# CodeYears privacy policy

Updated December 13, 2026. This policy covers the accompanying extension. CodeYears turns GitHub contributions into a city. It has no separate account, backend, analytics or advertising. It does not ask for a GitHub token, email address or password.

## Toolbar and local preferences

You can save a GitHub username under **My GitHub profile**. CodeYears checks the format locally. Clicking **Open profile** opens that GitHub URL in a new tab. The shortcut has no role in identifying a visitor or choosing a cache. Use **Edit** to change or remove it. Clearing yearly contributions leaves the shortcut in place.

Display and language settings stay on this device. After an upgrade, CodeYears saves the version number locally to show a gold dot until you acknowledge the update. Acknowledging it deletes the number. The icon and notes come from the extension package. Viewing them requires no network request. Click the version in settings to read them again.

## Data read from GitHub

The extension runs automatically only on github.com. The profile starts with the GitHub contribution graph by default. Miniature city uses the dates and display levels already on the page to choose buildings. GitHub supplies the tooltips. This view does not request activity history or cache the calendar.

Opening City from a tab, toolbar action or city link loads contribution history. On your own profile, CodeYears verifies your GitHub session and uses it to read the calendar and activity GitHub makes available to you. These may include private counts. GitHub controls organization access and single sign-on. On other profiles and in signed-out or unidentified sessions, requests for years and activities omit credentials. Public views can include anonymous private counts the profile owner shares.

The initial range covers up to three recent years. Complete weeks can include dates from adjacent years. Inspecting buildings requests available daily activity to show repository names and counts of commits, pull requests, reviews and issues. The earliest contributing day may also be checked for a GitHub join event. CodeYears does not query repository files, individual titles, pull request bodies or commit messages. It reads contributions from GitHub pages and does not access cookies via the Cookies API.

City also requests public repositories from api.github.com without credentials. Names and UTC creation dates are used on the current profile page to place houses outside the city. They do not change contribution totals.

## Retention and deletion

The storage permission lets CodeYears keep preferences, the optional shortcut, the pending version and yearly records in local extension storage. Yearly records include dates, counts, retrieval time and format versions, scoped by visitor, profile and year. Signed-in records match both the numeric account ID and login shown by GitHub. Signed-out records stay separate. If identity is unknown or a signed-in ID is unavailable, CodeYears skips yearly caching and reuse of old views. Version 1.0.1 ignores earlier yearly records. Full page HTML is never cached.

Current-year data can be reused for up to one hour within the same local day. Other years can be reused for up to 30 days. Expired data may remain until replaced or cleared. **More → Clear yearly contribution cache** removes this visitor’s records for this profile, including matching legacy entries. Other tabs refresh that city next time. Clearing is disabled when identity cannot be confirmed. Removing the extension deletes its local storage.

Activity details can be reused in page memory for up to five minutes. Returning to the graph hides City. Switching browser tabs hides your own city until your session is confirmed again. Changing accounts discards the old view. Leaving the page releases the scene and activity details. Local diagnostics may record error reasons and counts without visitor details, credentials, repository names or complete responses.

## Links and images

Road signs use personal accounts mentioned in the profile bio. Billboards use up to 16 organization links and existing avatars on the page. Signs open the linked GitHub profiles. Visible follower and following counts influence decorative traffic. Old manual sign settings are no longer used or synced. When the viewer is known, the current tab’s GitHub session storage holds the viewer scope, destination and usernames along the return route. Restoring a tab may restore this session.

The activeTab and scripting permissions let the toolbar interact with the current GitHub tab. Scripts and city artwork ship with the extension. Saving or copying a city image may reveal contributions visible to you. CodeYears does not upload the image.

[Contact the maintainer on GitHub](https://github.com/wxy/CodeYears/issues). Keep private activity, credentials and cache contents out of public reports.
