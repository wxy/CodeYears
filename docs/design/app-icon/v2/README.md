# CodeYears 应用图标 · 贡献格

1.0.0 采用「贡献格」图标。三栋等距楼宇延续初代构图，底座用深浅不同的绿色地块呼应 GitHub 贡献图。压低底座下的阴影，收弱立面的细线，保留三段建筑高度的辨识度。

标准母版为 `codeyears-contribution-tiles.svg`。16 px 和 32 px 工具栏图标共用 `codeyears-contribution-tiles-toolbar.svg`，简化窗线和接触阴影。1.0.1 加深后方高楼的阴影面，提亮前方屋顶，将 16 px 楼群和底座的缩放系数从 1.10 调到 1.39，主体宽度由约 12 px 增至 15 px。32 px 也从这份母版导出，供高分辨率下的小图标使用。商店和安装包的 128 px 图标使用 `codeyears-contribution-tiles-store.svg`。在 96 px 的方形主体内将楼群和底座放大 24%，把立面线条调整为约 1 px，并压低阴影。画布每边有 16 px 透明留白。[Chrome 商店图标规格](https://developer.chrome.com/docs/webstore/images#icon)

在仓库根目录重新导出发版资产：

```sh
for size in 16 32; do
  rsvg-convert -w "$size" -h "$size" -o "public/icons/codeyears-$size.png" docs/design/app-icon/v2/codeyears-contribution-tiles-toolbar.svg
done
for size in 48 512; do
  rsvg-convert -w "$size" -h "$size" -o "public/icons/codeyears-$size.png" docs/design/app-icon/v2/codeyears-contribution-tiles.svg
done
rsvg-convert --page-width 128 --page-height 128 --left 16 --top 16 -w 96 -h 96 -o public/icons/codeyears-128.png docs/design/app-icon/v2/codeyears-contribution-tiles-store.svg
```
