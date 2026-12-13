# 仓库院落的信箱

[原画](source.png)由内置 imagegen 为 CodeYears 生成，使用透明背景，没有使用网络素材。以左上方日照、红漆金属、木柱和石座适配等距民居。仅[运行图](../../../public/assets/city-runtime/repository-mailbox.png)随扩展分发，城市图例复用它。

原画为 1054 × 1492 px，运行图为 101 × 144 px。仓库根目录下执行以下命令缩小原画。

```sh
sips -Z 144 docs/design/repository-mailbox/source.png --out public/assets/city-runtime/repository-mailbox.png
```

石座中心约在图宽的 47% 和图高的 87% 处。以此标定 `src/renderers/city-baked-catalog.json`，让它和院落民居使用相同的地面投影及遮挡顺序。

## 生成提示词

```text
Create one isolated transparent PNG game sprite for an isometric city map. A single old-fashioned country roadside mailbox serving a tiny cottage courtyard. A generously proportioned oxblood vermilion red enamel rural mailbox with a gently arched top and inset hinged front door with a short horizontal dark brass mail slot; side has a small raised scarlet flag with a brass pivot, on one short stout weathered honey-oak post with a small square gray sandstone foot. Aged metal edge highlights, sunlight upper left, subtle paint wear, warm muted colors, realistic tactile materials, ambient occlusion only within the object. Premium finely hand-painted 2.5D miniature architectural realism like a detailed model village with terracotta roofs, brick and limestone. Aim for a clean legible silhouette at very small screen size. Slightly squat, overall height about 1.45 times the total width. Orthographic 2:1 isometric projection from above, parallel lines, horizontal edges at ±26.565 degrees. Front faces lower left, long side with flag extends towards upper right. Show the entire freestanding object, centrally framed with a little clear breathing space on every edge. No landscape, no ground patch, no house, no lettering or symbols, no logo, no numbers, no outline, no glow, no external cast shadow, no vignette, no flat vector art, no sticker outline. Every pixel outside the object must have real transparent alpha.
```
