# CodeYears 商店材料

[1.0.1 上传交接](store/city-1.0.1/README.md)包含当前版本的中英文更新、完整说明、隐私说明链接及审核步骤。以下旧版材料保留作历史记录。

[1.0.0 上传交接](store/city-1.0.0/README.md)提供首个正式版的中英文详细说明与审核步骤。各语言沿用 0.1.4 的完整截图组。

[0.1.4 上传交接](store/city-0.1.4/README.md)包含中英文文案、审核步骤与新增的微缩城市截图。每种语言保留 0.1.3 的前三张图。

0.1.3 候选构建从当前主页的 Bio 生成个人出口，从 Bio、资料栏与 Organizations 列表生成组织广告牌，仅使用页面已有的账号和图标。手动路牌和 Chrome 路牌同步已撤下。年度贡献缓存与语言偏好保存在本机，返程只属于当前标签页。候选构建的权限与数据用途见[随包隐私说明](../PRIVACY.md)。下方 0.1.2 材料描述此前提交的独立构建。

0.1.3 的起止年份在选定后自动更新，合计旁列出实际数据日期。切换浏览器标签页时，公开城市保留当前画面和取景，本人城市恢复前会核对会话。

城郊新增连绵的林木山脊和转向河谷的水系。五年城区沿实际外围安排出口，公路依山体和水面选择通路，延伸至画面外。静态车流使用当前主页已显示的关注和粉丝计数，在页面内调节车辆密度。


## 0.1.2 上传交接 · 2026-11-08

维护者确认已于2026-11-08将0.1.2提交Chrome商店审核；尚未确认审核通过或商店新版上线。此状态来自维护者确认，工具未操作或读取商店后台。正式包为 `release/codeyears-0.1.2-city.zip`（118文件，23,502,810 bytes），校验值与验证范围见[发行报告](reports/CITY-0.1.2-RELEASE.md)，名称和权限保持不变。[0.1.2新截图](store/city-0.1.2/README.md)展示本人真实贡献页：70%完整城市、800%建筑近景、400%公开项目悬停摘要，中英文各三张，全球组逐字节复用英文组；官网图片由独立同步PR处理。旧正式媒体保留。

本版新增按需读取建筑成员日的仓库名和活动数量，摘要用于解释时间规律及项目，不读取仓库文件、PR正文或提交说明，不提取具体PR/Issue标题；活动详情仅存五分钟页内内存。选中最早年份时最多额外查询首个非零日以确认Joined GitHub事件。没有新增账户、Token、后端、遥测、权限或地图本地持久化。商店数据披露须按这个实际读取范围核对，不能因为权限不变就沿用“只读贡献日期与数量”的说法。最新说明以[PRIVACY.md](../PRIVACY.md)为准。

下方是同步后的可复制说明，历史提交状态仅保留对应日期。

2026-11-04提审后：用户已确认提交0.1.1商店审核。该状态来自维护者确认，不是工具读取后台的结果；尚未确认审核通过或商店0.1.1上线。

2026-11-04本轮准备：0.1.1安装包及[完整上传材料](store/city-0.1.1/README.md)已制作并核验，中文、英文各三张，全球完整复用英文组；宣传图块不变。包内本地化名称、150%初始取景与新工具条均已反映到新图。浏览器工具禁止控制商店后台，本次未修改表单或提交审核，上传与最终提交由用户操作。下方0.1.0内容为已上架基线与历史核对。

更新：2026-11-04。0.1.0已上架，[公开详情页](https://chromewebstore.google.com/detail/codeyears/mhbphbpbjbndjhodbdmijdopidhcibia)可见版本0.1.0、更新日期11月4日和安装入口。下方可复制名称已按下一版要求同步源码词库，尚未进入上架包；冻结0.1.0 ZIP仍叫CodeYears，不重打或替换。下一版截图须按[分组与验收约定](#下一版截图与上传验收)重新准备；[11月3日媒体包](store/city-0.1.0/media-2026-11-03/README.md)仅为首版历史素材。实际核对见[报告](reports/STORE-LOCALIZATION-2026-11-04.md)，本文不冒充控制台表单副本。

## 简体中文 · 可复制

名称（来自当前软件包）：

```text
CodeYears：GitHub 贡献之城
```

简短说明：

```text
免费的 GitHub 贡献历史可视化扩展。选择年份，用真实每日贡献生成贡献之城。
```

详细说明：

```text
代码岁月，自成风景。

CodeYears 在 GitHub 个人主页的贡献区提供“城市 / 贡献图”标签。默认保留 GitHub 原图；点击“城市”后，才读取当前会话可见的每日贡献，默认展示最近三年。可修改起止年份后应用。

先看到完整空场地与道路，再随已校验的年度数据填入地块。未知、尚未返回和未来日期不会被填成零贡献。读取、取消、警告与失败状态在画布浮层中显示，正常完成后隐藏。

从多年街区到建筑近景，支持滚轮缩放和拖动平移；聚焦城市画布后可用方向键平移、按 + 放大、- 缩小。右下角工具条提供全景图标、当前比例和最大倍率图标；初始100%对应旧版150%的取景，最小50%、最大不超过2000%，较小城市受素材细节上限约束；全景图标缩到允许的下限并居中。可在当前页面内展开和收起，展开后按 Esc 或点击遮罩返回。缩放不会改变真实数量或重新决定建筑合并。

零贡献区域以自然地块或城市邻域铺装表达；少量正贡献从平房开始，逐步对应低层住宅、公寓、办公楼与大厦。道路、河道和城郊景观只作装饰。年份按 ISO 完整周组织，边界日期可能归入相邻周年，因此所选周年合计可能与 GitHub 公历年统计不同。

城市轮廓随活动地块变化，长空闲区保留为野外，分离街区通过道路连接。更多住宅、商铺和公共建筑、英文路名、静态车辆与红绿灯及两种桥梁丰富街景。悬停建筑可查看时间规律、相关仓库和大致的提交、PR、评审与Issue数量汇总；详情按需读取，在同页内存中复用五分钟，不代表完整统计。明确确认加入GitHub的单日事件时，以一座高塔纪念。

切回官方贡献图或其他标签页后，先核对身份与缓存期限，条件未变则复用已生成地图和画布，避免重新计算与绘制。离开主页或刷新、清除、身份失败时释放。数据加载最多并行读取两个源年。

“更多”将主页操作与帮助分组，帮助和图例可折叠；点击菜单外部或按 Esc 可关闭菜单。可查看数据与操作帮助，刷新或清除当前主页缓存，并选择英文、简体中文或跟随浏览器。界面双语不等于 GitHub 网页任意语言均可解析：当前贡献来源主要验证英文页面。

左键点击扩展图标可快捷打开当前 GitHub 主页的城市。右键点击扩展图标，选择浏览器原生菜单中的“选项”，可更改全局界面语言，并查看版本、帮助、隐私和反馈入口。语言设置会保存到本机，并同步到 GitHub 页内入口。

调整取景后，可在画布上右键使用浏览器原生保存或复制图片菜单。CodeYears 不提供独立导出或分享服务。

完全免费，无需 GitHub Token 或独立登录。没有后端、广告或遥测。贡献日期与数量按访问者、主页和年份在本机浏览器缓存；身份无法确认时不复用缓存。仅请求 GitHub，不自动上传城市图片。

GitHub 贡献页面不是稳定公开 API。页面语言、结构或访问权限变化可能导致获取停止；失败和缺失数据不会当作零。适用于 Chrome；Edge 尚未完成独立验收。新商店截图来自维护者本人GitHub贡献页的真实数据快照；你的城市会反映你自己的贡献。
```

## English · Copy-ready

Name (from the current package):

```text
CodeYears: GitHub Contribution City
```

Short description:

```text
A free GitHub contribution visualizer. Turn real daily contributions into a city.
```

Detailed description:

```text
Your years of code, a city of their own.

CodeYears adds City and Contributions tabs to the contribution section of a GitHub profile. GitHub's original graph remains selected by default. Click City to read the daily contributions visible to your current GitHub session, starting with the most recent three years. Change the year range and apply it when you want to explore further.

A complete empty site and road network appear first. Validated yearly data then fills the city. Unknown, pending and future dates are never treated as zero contributions. Loading, cancellation, warnings and errors appear in an overlay on the canvas, which hides after normal completion.

Explore multiple neighborhoods or zoom into individual buildings. Use the wheel to zoom and drag to pan. When the city canvas is focused, use arrow keys to pan, + to zoom in, and - to zoom out. The compact toolbar offers Fit view, the current percentage and Maximum zoom. The initial 100% view corresponds to the former 150% view, with a 50% minimum and a 2000% ceiling, also constrained by artwork detail for smaller cities. Fit view centers the city at the allowed minimum. Expand the same canvas within the page, then press Esc or click the backdrop to return. Zooming does not change the underlying counts or replan merged buildings.

Zero-contribution areas use natural plots or paving near urban neighborhoods. Positive contributions begin with small houses, then progress through low-rise homes, apartments, offices and towers. Roads, rivers and scenery outside the city are decorative. The city groups complete ISO weeks, so year-boundary dates and totals can differ from GitHub's calendar-year statistics.

Active plots shape irregular neighborhoods, with wilderness during long quiet periods and roads connecting separated districts. More homes, shops and public buildings, English road labels, static vehicles and signals, and two bridge styles enrich the city. Hover over a building for time patterns, related repositories and approximate commit, PR, review and issue totals. Details load on demand and reuse a five-minute page-local cache; they are not complete statistics. An explicitly confirmed single-day Joined GitHub event is marked by a distinctive tower.

Returning from the original graph or another browser tab checks identity and cache validity, then reuses the existing map and unchanged canvas. Leaving the profile, refreshing or clearing data, or an identity-check failure releases the city. Up to two source years load in parallel.

More groups profile actions and help, with collapsible help and legend sections. Click outside the menu or press Esc to close it. Open More for data and viewing help, refresh and cache removal, and the interface language setting: English, Simplified Chinese or the browser language. A bilingual interface does not mean every GitHub page language can be parsed. The contribution source has primarily been validated on English pages.

Left-click the extension icon to quickly open the city on the current GitHub profile. Right-click the extension icon and choose Options from the browser's native menu to change the global interface language and find the version, help, privacy and feedback links. The language preference is saved locally and applies to the GitHub page controls as well.

After adjusting the view, right-click the canvas to use your browser's native image save or copy menu. CodeYears has no separate export or sharing service.

Free to use, with no GitHub token or separate sign-in. No backend, ads or telemetry. Contribution dates and counts are cached locally by viewer, profile and year; the cache is not reused when viewer identity cannot be confirmed. Requests go only to GitHub, and city images are not uploaded automatically.

GitHub's contribution pages are not a stable public API. Changes to page language, structure or access may stop loading. Missing or failed data is not replaced with zeros. Available for Chrome; Edge has not completed separate validation. New store screenshots show the maintainer's own GitHub contribution history at capture time; your city will reflect your own activity.
```

## 字段、链接与隐私填写依据

单一用途 / Single purpose：在 GitHub 个人贡献区，将当前会话可见的每日贡献数量呈现为可切换的城市视图。Visualize the daily contribution counts visible to the current GitHub session as a switchable city in a profile's contribution section.

建议主分类：Developer Tools（以提交时控制台实际选项为准）。界面/本地化目录：英文 `en`、简体中文 `zh_CN`。用户已要求将 CodeYears 登记到现有个人网站，官网、支持和隐私页由[网站 PR #51](https://github.com/wxy/xingyu.wang/pull/51)交付，已按授权合入并完成生产部署。2026-11-03直接核对以下正式域名及中文对应地址均返回200，隐私内容与当前实现一致，可用于商店填写；详见[官网上线记录](reports/CITY-WEBSITE-PUBLICATION.md)。

| 商店字段 | 已上线的正式 URL |
| --- | --- |
| 官方网站 | https://xingyu.wang/extensions/codeyears |
| 支持 | https://xingyu.wang/extensions/codeyears/about |
| 隐私政策 | https://xingyu.wang/extensions/codeyears/privacy |

中文对应地址在路径前加 `/zh`。这些页面提供产品介绍、支持和政策，不建设独立贡献数据网站。公开源码仍以 [PRIVACY.md](https://github.com/wxy/CodeYears/blob/main/PRIVACY.md)保留隐私说明，问题反馈使用 [GitHub Issues](https://github.com/wxy/CodeYears/issues)。资料准备不等于已填写或提交隐私表单。

| 项目 | 对应行为 |
| --- | --- |
| GitHub 站点范围 | content_scripts.matches 为 https://github.com/*；自动挂轻量入口。点击城市前不请求贡献历史或读取贡献缓存，不预载建筑。不能填写为没有网站访问 |
| activeTab / scripting | 工具栏点击后，在当前 GitHub 标签页执行包内入口并定位城市 |
| storage | 本机语言偏好，以及按访问者/主页/源年隔离的日期数量缓存；提供刷新与清除 |
| 数据处理 | 主页名、访问者用户名/登录状态、日期数量、所选范围和必要缓存元信息；按需读取建筑成员日的仓库名、活动类型、可读数量及用于去重的链接，以及最早年份的单日加入事件确认；详情仅在当前页内存复用五分钟。本地处理也应按控制台实际分类披露 |
| 传输与代码 | 仅向 GitHub 请求页面；程序、词库与运行图片来自安装包，无远程执行代码、项目后台、遥测或自动图片上传 |

以上是现有行为的填写依据，不替维护者选择法律分类或确认图片权利。用户已取消专门隔离账户与A/B登录切换验收；不再索取账号、密码或Cookie，不将未执行的身份矩阵写成通过。

## 权限说明与测试步骤草稿

以下为填写参考。用户已自行完成提交，工具未逐项读取实际填入值，不将这份参考表视为实际表单或数据使用认证：

| 字段 | English copy |
| --- | --- |
| Single purpose | Visualize daily GitHub contribution counts visible to the current GitHub session as a switchable city on a profile, with local caching. |
| activeTab | A click on the extension icon grants temporary access to the active GitHub tab so CodeYears can open the city there. It does not operate on other sites. |
| scripting | Runs the packaged entry script in the active GitHub tab when the extension icon is clicked, then opens the existing city view. No remote scripts are executed. |
| storage | Stores the interface language and yearly contribution dates/counts locally, scoped by viewer and profile. Users can refresh or clear the current profile cache. No browser cloud sync is used. |
| GitHub content script scope | Adds the City/Contributions entry on GitHub profile pages. Contribution history and assets load only after the user chooses City; switching away cancels the work and clears the city. |
| Remote code | No. Executable code, language catalogs and visual assets are bundled with the extension. GitHub HTML is parsed as data, not executed. |

测试说明：无需CodeYears账户或GitHub Token；使用评审者已有GitHub会话打开可访问的个人主页，等待原贡献区出现，点击City，确认先有空场地/路网再填入。打开More查看语言/帮助/缓存操作；缩放、平移、Expand及Esc/遮罩返回。点击Contributions或切到其他标签后，原贡献区恢复；再进入City可重新读取。图标左键直接打开当前主页城市，原生右键Options可选择语言。没有独立暂停/重播或生成分享图片按钮。未承诺任意匿名页面/语言/组织可见性均可解析，不提供用户日常账户凭证。

数据披露按当前实际字段核对：处理GitHub用户名/登录状态、当前主页及年度贡献URL、贡献日期/数量和本地缓存元信息。未读取Chrome浏览历史列表、密码、Token或Cookie值；复用浏览器已有会话不等于提取凭证。不能因“本地处理”勾选“不处理用户数据”：Chrome官方[用户数据FAQ](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq)明确本地处理也需要披露。最终数据类型和Limited Use声明由提交者对照真实字段确认；此处不自动作认证。

## 下一版名称

商店标题取自包内 `manifest.json.name`，不是详细说明的首行。源码现使用 `__MSG_extensionName__`，由 `_locales/en/messages.json` 和 `_locales/zh_CN/messages.json` 提供上述两种名称；`default_locale: en`保留，未单独支持语言回退英文。名称随浏览器/商店语言选择，不跟随扩展“更多”内的界面语言偏好。品牌仍为CodeYears。

两种名称均少于官方75字符上限；冒号是本项目采用的表达方式，不是商店强制格式。功能短语只描述已有的GitHub贡献城市可视化，不添加无关关键词，也不承诺搜索排名效果。[名称字段](https://developer.chrome.com/docs/extensions/reference/manifest/name)、[元数据与关键词政策](https://developer.chrome.com/docs/webstore/program-policies/listing-requirements)。上传新包并通过审核后才会更新线上名称；发布前再确定版本号，本轮不覆盖0.1.0冻结包。

## 下一版截图与上传验收

2026-11-04实际核对：中文页只显示中文操作图，英文页只显示英文近景，未单独支持的法语页显示全球英文全景。本地化截图没有与全球组拼接。官方[商店本地化说明](https://developer.chrome.com/docs/webstore/cws-dashboard-listing)确认可分别上传当地截图，但其中的排列说明不能当作两组会合并的保证；本项目按当前线上结果准备完整的独立分组。

下一版界面确定后，为每个已支持语言制作以下三个不同场景；当前尚未制作这些新图：

| 顺序 | 简体中文组 `zh_CN` | English组 `en` | 全球组 |
| --- | --- | --- | --- |
| 01 | 中文多年城市全景 | 英文多年城市全景 | 与英文01同一文件 |
| 02 | 中文展开街区近景 | 英文展开街区近景 | 与英文02同一文件 |
| 03 | 中文页内标签与操作 | 英文页内标签与操作 | 与英文03同一文件 |

- 每组完整上传三张1280×800 RGB PNG/JPEG，组内画面不同；界面、标题和示例说明使用对应语言。不用一张当地截图搭配全球组来补足场景。
- 全球组与English组必须使用同一套英文成品，数量、顺序和文件SHA-256一致。跨这两组复用是明确要求，不为避免重复而删减。小型和顶部宣传图块为全球素材，不能替代截图。
- 保留示例数据标记和真实功能边界。新版本界面变化后重截，不把0.1.0历史截图直接当作新版素材；以后新增语言也提供完整的同场景组。
- 上传后先在控制台逐组核对；发布后分别打开 `?hl=zh-CN`、`?hl=en` 和 `?hl=fr` 的公开详情页，确认每页三张、顺序及语言正确，法语回退整套英文全球组。同时核对中英文标题及未支持语言的英文回退。记录实际结果后才算商店验收完成。

## 0.1.0历史图片与官方规格

[2026-11-03媒体包](store/city-0.1.0/media-2026-11-03/README.md)包含全球英文全景、English当地近景、简体中文当地操作各一张1280×800 JPEG，以及440×280小型和1400×560顶部宣传PNG。各组一张造成线上每种语言只看到一个场景，不再作为下一版完整上传方案。下方两张PNG为2026-11-02的历史候选，来源见[旧截图说明](store/city-0.1.0/README.md)：

1. [多年总览与页内标签](store/city-0.1.0/01-overview.png)
2. [同一画布展开近景](store/city-0.1.0/02-closeup.png)

两图均清楚标“示例数据 / Demo data”，使用受控GitHub样式外壳与未修改的正式City入口/渲染器，不冒充真实登录页面。两图已由本地确认尺寸、标签与画面可接受；截图对应此前固定SHA，More收起与普通展开外观未变，保留原图，不补宣传图或重截。最终候选源码与本地报告对应#46的组合记录，而不是把截图SHA当作后续功能的验收SHA。正式图标沿用 `public/icons/codeyears-128.png`，本任务不修改或复制新图标。

2026-11-02核对Chrome官方现行文档：短说明最多132字符；截图至少1张、最多5张，采用1280×800（也接受640×400）、方角、无外围留白；本次选用前者。商店图标128×128；本地化详情和截图可按支持语言分别设置。可选宣传图不是本次两张截图的替代品。[文案建议](https://developer.chrome.com/docs/webstore/best-listing)、[图片规范](https://developer.chrome.com/docs/webstore/images)、[商店字段与本地化](https://developer.chrome.com/docs/webstore/cws-dashboard-listing)。上述为本次读取到的规范，不宣称商店已审核图片；提交时仍以控制台为准。

## 本地验证与提交前边界

[PR #47](https://github.com/wxy/CodeYears/pull/47) 的菜单分组、菜单外部与Esc关闭、同一画布展开返回、方向键平移已在本地真实Chrome验证。[PR #48](https://github.com/wxy/CodeYears/pull/48) 的图标原生“选项”已由用户切换English，看到Saved并确认刷新仍为English，GitHub入口也已联动英文；上述已有功能已纳入双语正文。

英文菜单边界、点击展开遮罩关闭、内容点击不误关与Esc焦点恢复已在真实Chrome复核。每日数据表已移除，精确数据仍用于内部渲染与校验。用户随后从项目dist移除后重装，确认刷新无权限提示；真实首次进入、工具栏、退出调试接管后的原生后台切换/取消/恢复通过，见 [主线安装/后台报告](reports/CITY-LOCAL-INSTALL-AND-BACKGROUND.md)。快照调度与性能仍以[此前报告](reports/CITY-FIRST-RELEASE-LOCAL.md)限定范围为准，不宣称60FPS、长期内存或完整性能预算通过。Edge和商店签名包安装未验收。

本地#46已追溯59张运行图并更新ASSETS.md中的来源和现行条款；来源记录不替代法律权益保证，不将位图独立复用自动解释为代码MIT。本次仅同步材料，没有上传、审核或发布动作。详细实际证据见 [本任务报告](reports/CITY-RELEASE-STORE-MATERIALS.md)。

## 2026-11-03提交材料核对

| 项目 | 已核对结果 |
| --- | --- |
| 发行包 | `release/codeyears-0.1.0-city.zip`，0.1.0，79文件，112526864 bytes；SHA-256 `b0f004a227a68d8acce314343cf91cc053121a35ca09f009aa48106a99208018`。本轮只读核对，文件未改，不重复构建。 |
| 名称/短说明 | CodeYears；英文81字符、简体中文40字符，均与包内词库一致且不超过132。详细说明与当前City功能一致。 |
| 商店图标 | `public/icons/codeyears-128.png`，128×128 RGBA PNG；与包内图标一致。 |
| 截图 | #54提供三张1280×800 RGB JPEG及两张RGB PNG宣传图块，已核对规格/哈希与示例标签。旧两张PNG留存为历史，不重复混传。 |
| 隐私与支持 | GitHub API已确认仓库public、main的PRIVACY.md存在、Issues启用。网站PR #51已合入并生产部署，双语六路由正式域名200；本地完整GEO 62项通过。不建设独立贡献数据网站。尚未通过商店控制台预览核对链接，上传时连同账户联系信息检查。 |
| 当前账户 | 用户2026-11-03已自行完成提交，并再次明确CodeYears仍在审核；工具未独立读取控制台。 |
| 最终动作 | 商店提交由用户完成；本工具未代填、代上传、接受条款或付款，也未替用户发布商店版本。GitHub里程碑按本轮独立授权归档发布。 |

本次重新读取官方[发布流程](https://developer.chrome.com/docs/webstore/publish)、[清单短说明](https://developer.chrome.com/docs/extensions/reference/manifest/description)、[商店字段](https://developer.chrome.com/docs/webstore/cws-dashboard-listing)、[图片规范](https://developer.chrome.com/docs/webstore/images)、[隐私字段](https://developer.chrome.com/docs/webstore/cws-dashboard-privacy)与[账户设置](https://developer.chrome.com/docs/webstore/set-up-account)。正式包低于官方2GB上限；所需图形为128px图标及至少一张截图，宣传图/视频可选，本轮不为它们扩大素材制作。控制台当前字段与用户账户条件仍需实际核对。

上述可复制正文已同步紧凑工具条和新的默认取景，源码与真实Chrome重载验收经[PR #59](https://github.com/wxy/CodeYears/pull/59)交付，实际证据见[工具条报告](reports/CITY-COMPACT-ZOOM-TOOLBAR.md)。未发布商店新版，不能作为线上0.1.0说明直接覆盖。新截图仍待下一版界面定稿后制作；历史0.1.0媒体不改。
