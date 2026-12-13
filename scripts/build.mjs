import { parseArgs } from "node:util";
import { cp, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { build, normalizePath } from "vite";

const { values } = parseArgs({
  options: { outDir: { type: "string", default: "dist" }, watch: { type: "boolean" } },
});
const watch = values.watch ? {} : null;
const catalogPath = normalizePath(resolve("src/renderers/city-baked-catalog.json"));
const previewOnly = new Set(JSON.parse(await readFile("scripts/city-preview-only.json", "utf8")));
async function cityCatalog() {
  const sprites = JSON.parse(await readFile(catalogPath, "utf8"));
  for (const id of previewOnly) delete sprites[id];
  return sprites;
}

await build({ build: { outDir: values.outDir, watch, ...(values.watch ? { emptyOutDir: false } : {}) } });
for (const [entry, name] of [["entry", "CodeYearsEntry"], ["update-worker", "CodeYearsUpdate"]]) {
  await build({
    configFile: false,
    publicDir: false,
    build: {
      target: "es2022", outDir: values.outDir, emptyOutDir: false, watch,
      lib: { entry: `src/extension/${entry}.ts`, name, formats: ["iife"], fileName: () => `${entry}.js` },
    },
  });
}
await build({
  configFile: false,
  publicDir: false,
  build: {
    target: "es2022",
    outDir: values.outDir,
    emptyOutDir: false,
    watch,
    lib: {
      entry: "src/extension/content.ts",
      formats: ["es"],
      fileName: () => "content.js",
    },
  },
});
await build({
  configFile: false,
  publicDir: false,
  build: {
    target: "es2022", outDir: values.outDir, emptyOutDir: false, watch,
    lib: { entry: "src/extension/miniature-calendar.ts", formats: ["es"], fileName: () => "calendar.js" },
  },
});
await build({
  configFile: false,
  publicDir: false,
  define: { __CODEYEARS_CITY_ONLY__: "true" },
  plugins: [{
    name: "codeyears-city-catalog",
    enforce: "pre",
    async load(id) {
      if (id === catalogPath) return JSON.stringify(await cityCatalog());
    },
  }],
  build: {
    target: "es2022", outDir: values.outDir, emptyOutDir: false, watch,
    lib: { entry: "src/renderers/landscape.ts", formats: ["es"], fileName: () => "landscape.js" },
  },
});

// 设计源图留在public供素材生成器使用，发行目录只复制预烘焙运行图。
for (const name of ['manifest.json', '_locales', 'icons']) {
  await cp(resolve('public', name), resolve(values.outDir, name), { recursive: true });
}
for (const { file } of Object.values(await cityCatalog())) {
  await cp(resolve('public/assets/city-runtime', file), resolve(values.outDir, 'assets/city', file));
}
await cp(resolve('public/assets/calendar'), resolve(values.outDir, 'assets/calendar'), { recursive: true });
