# CodeYears 1.0.1 商店交接

## 更新现有条目

2026-12-13 核对[商店公开页](https://chromewebstore.google.com/detail/codeyears/mhbphbpbjbndjhodbdmijdopidhcibia)，显示版本为 1.0.0。以下材料供维护者自行提交。未进入开发者后台，未上传、送审或修改商店设置。

1. 在[开发者后台](https://chrome.google.com/webstore/devconsole)选择现有 CodeYears 条目，ID 为 `mhbphbpbjbndjhodbdmijdopidhcibia`。在 Package 中选择 Upload new package，上传 `codeyears-1.0.1-city.zip`。若此条目已启用 Verified CRX Uploads，须使用已登记密钥签名的 CRX。参见 [Chrome 官方更新流程](https://developer.chrome.com/docs/webstore/update)。
2. 在 Store listing 选择对应语言，直接替换为[完整详细说明](store-listing.md)，其中已包含下方的更新摘要。若保留原文，可只把摘要插入产品介绍后，并把旧文案里的工具栏设置范围改为「任意页面」。名称和简短说明可沿用。商店图标使用 [128 × 128 透明 PNG](../../../public/icons/codeyears-128.png)，与包内默认图标一致。金点仅在升级待查看时绘制。旧商店截图未重拍。
3. 当前公开页的[官网隐私政策](https://xingyu.wang/extensions/codeyears/privacy)日期为 2026-11-21。建议将 Privacy practices 里的隐私政策链接更新为 [1.0.1 中英双语隐私说明](https://github.com/wxy/CodeYears/blob/main/PRIVACY.md)，并核对下方本地存储用途和数据披露。权限与自动运行域名没有增加。参见 [Chrome 隐私填写说明](https://developer.chrome.com/docs/webstore/cws-dashboard-privacy)。
4. 按需填写以下审核步骤，保存后选择 Submit for review。提交审核与商店上架分开确认。

ZIP 含 138 个文件，共 24,612,095 字节。随附的 `.zip.sha256` 仅用于校验。SHA-256 为 `622515eca6c1e2e50b92d867e2e900ed48ba51d0f0b3743dcfd99548289728c6`。

## 英文更新摘要

```text
What’s new in CodeYears 1.0.1

• Save your GitHub username on this device and open your profile from any tab. Display settings are available everywhere.
• Select six or more years to see the whole city with year labels. A white compass lines up with the roads, and red mailboxes mark public repositories.
• Loading several years takes fewer requests. Switching accounts and clearing cached data across tabs are more reliable.
• A gold dot on the toolbar icon means there’s an update to read. Click the version in settings to revisit it.

No new extension permissions are required.
```

## 简体中文更新摘要

```text
CodeYears 1.0.1 更新

• 保存 GitHub 用户名后，可从任意网页一键打开自己的主页，也能随时调整显示设置。用户名仅保存在本机。
• 选择六年或更多年份时，地图自动展示全景和分区年份。白色罗盘与道路对齐，民居前的红信箱标出公开仓库。
• 查看多年贡献时减少了网络请求，改进了账号切换和跨标签页清除缓存的处理。
• 升级后，图标右下角的金色圆点会提醒你查看本次变化。点击设置底部的版本号可以回看。

本次更新没有新增扩展权限。
```

## 审核步骤

```text
No test account, token or payment is required. Please allow the extension to run on github.com.

1. On a new install, click the toolbar icon from any tab. Save wxy under My GitHub profile and click Open profile. Saving validates the format locally. Only clicking the link opens https://github.com/wxy. Edit lets you remove the shortcut.
2. On that signed-out profile, enable Show City tab in the popup and click Open City. Try six years, inspect a building, then open More to refresh the years or clear the yearly contribution cache.
3. Click the version at the bottom of settings to see the release notes. When updating from 1.0.0, the toolbar icon displays a gold dot. Closing the popup keeps it. Acknowledging the notes removes the local pending version and restores the original icon. First installs go straight to settings.
4. The extension uses local storage for appearance, language, the optional profile shortcut, pending version and yearly records. Signed-in yearly records match the GitHub account ID and login. Only the viewer’s own profile can use the current session for contribution details. Other profiles use public data. The update worker loads packaged icon files only. There is no new permission, external update service or telemetry.
```

## 本地存储用途

```text
The storage permission keeps display and language preferences, an optional GitHub profile shortcut, the pending update version and yearly contribution records on this device. The shortcut is user-entered and only opens a link. Logged-in records use the visitor’s GitHub account ID and login to keep cached contributions separate across accounts. Acknowledging the update removes the pending version. These settings and caches are not sent to a CodeYears server or synced through Chrome.
```
