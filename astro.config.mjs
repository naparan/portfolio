// @ts-check
import { defineConfig } from "astro/config";

// 公開先は環境変数で切り替える。未指定なら GitHub Pages のプロジェクトページ
// (https://naparan.github.io/portfolio/) 向けになる。
// 独自ドメインに移したら、デプロイ workflow で SITE_URL=https://<domain>、
// BASE_PATH=/ を渡すだけでよい。
export default defineConfig({
  site: process.env.SITE_URL ?? "https://naparan.github.io",
  base: process.env.BASE_PATH ?? "/portfolio",
});
