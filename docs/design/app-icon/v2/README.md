# CodeYears 应用图标 · 贡献格

1.0.1 保留「贡献格」的三栋等距楼宇和绿色地块，去掉外层浅色圆角底板、圆角裁剪和底座外的投影。三份 SVG 母版都使用透明背景。

| 尺寸 | 母版 | 设计 |
| --- | --- | --- |
| 16、32 px | `codeyears-contribution-tiles-toolbar.svg` | 省略窗线，加深高楼阴影面，提亮前排屋顶。16 px 的主体宽度约 15 px。 |
| 48、512 px | `codeyears-contribution-tiles.svg` | 保留窗线和楼脚阴影，沿用小图标的取景比例。 |
| 128 px | `codeyears-contribution-tiles-store.svg` | 安装包和地图署名共用此图。主体位于居中的 96 × 96 px 区域内，四边至少留 16 px 透明区。 |

在仓库根目录运行以下命令导出发行图标。128 px 版本的留白参照 [Chrome 商店图标规格](https://developer.chrome.com/docs/webstore/images#icon)。

```sh
for size in 16 32; do
  rsvg-convert -w "$size" -h "$size" -o "public/icons/codeyears-$size.png" docs/design/app-icon/v2/codeyears-contribution-tiles-toolbar.svg
done
for size in 48 512; do
  rsvg-convert -w "$size" -h "$size" -o "public/icons/codeyears-$size.png" docs/design/app-icon/v2/codeyears-contribution-tiles.svg
done
rsvg-convert --page-width 128 --page-height 128 --left 16 --top 16 -w 96 -h 96 -o public/icons/codeyears-128.png docs/design/app-icon/v2/codeyears-contribution-tiles-store.svg
```
