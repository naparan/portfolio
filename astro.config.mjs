// @ts-check
import { defineConfig } from "astro/config";

// 公開先: https://naparan.com/（独自ドメインなので base は "/"）。
// デプロイ workflow の SITE_URL / BASE_PATH で上書きできる。
export default defineConfig({
  site: process.env.SITE_URL ?? "https://naparan.com",
  base: process.env.BASE_PATH ?? "/",
});
