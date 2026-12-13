import catalog from './city-baked-catalog.json';
import { createCityDecoration } from './city-decorations';
import { CITY_GROUND_ATLAS, prepareCityGroundAtlas } from './city-ground-tiles';

export interface CitySprite {
  canvas: HTMLCanvasElement;
  left: number; top: number; width: number; height: number;
  nativeWidth: number; nativeDepth: number;
  baselineHeight: number;
  sampleId: string;
}
export type CityImages = Record<string, CitySprite>;
const sprites: Record<string, Omit<CitySprite, 'canvas'> & { file: string }> = catalog;

/** 直接载入已标定的运行PNG；源图转换由本地素材生成器完成。 */
export async function loadCityImages(base: string, ids: readonly string[], signal?: AbortSignal): Promise<CityImages> {
  const images: CityImages = {};
  try {
    signal?.throwIfAborted();
    const unique = [...new Set(ids)];
    const requests = unique.map(async id => {
      const decoration = createCityDecoration(id);
      if (decoration) return { [id]: decoration };
      const entry = sprites[id];
      if (!entry) throw new Error(`未找到城市素材：${id}`);
      const response = await fetch(new URL(entry.file, base), { signal });
      if (!response.ok) throw new Error(`素材读取失败：${response.status}`);
      const bitmap = await createImageBitmap(await response.blob());
      const canvas = document.createElement('canvas');
      try {
        signal?.throwIfAborted();
        canvas.width = bitmap.width; canvas.height = bitmap.height;
        const context = canvas.getContext('2d');
        if (!context) throw new Error('无法创建城市素材画布。');
        const groundAtlas = id === CITY_GROUND_ATLAS;
        // 仅在解码地纹时调色，复用同一张图和已有纹理缓存。
        if (groundAtlas) context.filter = 'brightness(1.11) saturate(1.18) hue-rotate(12deg)';
        context.drawImage(bitmap, 0, 0);
        if (groundAtlas) {
          context.filter = 'none';
          prepareCityGroundAtlas(context);
        }
        const { file: _file, ...metadata } = entry;
        return { [id]: { canvas, ...metadata } };
      } catch (error) {
        canvas.width = canvas.height = 0;
        throw error;
      } finally { bitmap.close(); }
    });
    const results = await Promise.allSettled(requests);
    for (const result of results) if (result.status === 'fulfilled') Object.assign(images, result.value);
    // 信箱只帮助辨认仓库。图片缺失时仍可从院落打开卡片。
    const failed = results.find((result, i) => result.status === 'rejected' && unique[i] !== 'repository-mailbox');
    if (failed?.status === 'rejected') throw new Error('城市素材加载失败，请重新生成风景。', { cause: failed.reason });
    signal?.throwIfAborted();
    return images;
  } catch (error) {
    closeCityImages(images);
    throw error;
  }
}

export const closeCityImages = (images: CityImages) => Object.values(images).forEach(sprite => {
  sprite.canvas.width = sprite.canvas.height = 0;
});

/** 每级只缩小一半，避免远景细线随像素位置跳闪。首级原图由调用方管理。 */
export function spriteSamples(original: HTMLCanvasElement) {
  const levels = [original];
  let source = original;
  while (Math.max(source.width, source.height) > 32) {
    const small = document.createElement('canvas');
    small.width = Math.ceil(source.width / 2);
    small.height = Math.ceil(source.height / 2);
    const target = small.getContext('2d')!;
    target.imageSmoothingQuality = 'high';
    target.drawImage(source, 0, 0, small.width, small.height);
    levels.push(small);
    source = small;
  }
  return levels;
}

export function spriteAtSize(levels: HTMLCanvasElement[], width: number, height: number) {
  for (let i = levels.length - 1; i > 0; i--) {
    if (levels[i].width >= width && levels[i].height >= height) return levels[i];
  }
  return levels[0];
}
