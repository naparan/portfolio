# Naparan Portfolio 使い方(自分用)

公開先: https://naparan.github.io/portfolio/

## 作品をアップロードする（PC・スマホ）

ブラウザだけで作品を追加・編集できる。保存するとこのリポジトリに直接コミットされ、
数分後にサイトへ反映される。

### Pages CMS（おすすめ）

1. https://app.pagescms.org を開いて GitHub でログイン
2. 初回だけ、案内に従って Pages CMS の GitHub App を `naparan/portfolio` にインストール
3. リポジトリ `naparan/portfolio`、ブランチ `main` を選ぶ
4. 「作品」→「Add an entry」で、タイトル・カテゴリー・画像・説明文などを入力して保存

スマホの場合はホーム画面に追加しておくとアプリのように使える。

- 画像は `src/assets/works/` に保存され、ビルド時に自動で WebP に圧縮される。
  スマホで撮った大きな写真をそのまま上げてもよい。
- 動画は `public/media/works/` に保存される。圧縮されないので、
  なるべく数十 MB 以下にしてから上げること（GitHub は 1 ファイル 100 MB が上限）。
  長い動画は YouTube に上げて「リンク」欄に URL を入れる方が軽い。
- 「動画」欄に 2 本以上入れると、横に並べて同時再生する比較表示になる。
- 「下書き」にチェックを入れるとサイトには出ない。

### 活動記録を書く

Pages CMS の「活動記録」→「Add an entry」で、タイトル・日付・本文を書き、画像を 1〜2 枚添えて保存する。
1 枚なら横いっぱい、2 枚なら横に並べて表示される。

GitHub から直接書く場合は、`src/content/logs/_template.md` をコピーして
`src/content/logs/2026-10-28-内容.md` のような名前で保存し、画像は `src/assets/logs/` に置く。
`_` で始まるファイルはサイトに出ない。

### GitHub から直接

github.com（スマホなら GitHub アプリ）で `src/content/works/` に Markdown を追加してもよい。
書き方は既存のファイル（例: `src/content/works/blender-gun.md`）を真似すればよい。

```md
---
title: 作品名
category: cg          # program / cg / other
date: "2026-10-27"
thumbnail: ../../assets/works/画像ファイル名.jpg
link: https://youtu.be/xxxx   # 任意
badge: YouTube 1:23           # 任意
---

説明文（Markdown が使える）
```

## ローカルで動かす

Node.js 22.23.4 以上（`.nvmrc` は 24）が必要。

```sh
npm install
npm run dev      # http://localhost:4321/portfolio/
npm run build    # dist/ に出力
```

## 構成

| パス | 中身 |
| --- | --- |
| `src/content/works/` | 作品 1 件 = Markdown 1 ファイル |
| `src/content/logs/` | 活動記録 1 件 = Markdown 1 ファイル（`_template.md` がひな形） |
| `src/assets/logs/` | 活動記録の画像 |
| `src/content.config.ts` | 作品の項目定義 |
| `.pages.yml` | Pages CMS の入力欄の定義（`content.config.ts` と揃える） |
| `src/assets/works/` | 作品の画像 |
| `public/media/works/` | 作品の動画 |
| `src/pages/` | トップ・プロフィール・作品一覧・活動記録 |
| `src/styles/global.css` | スタイル |
| `src/scripts/main.js` | メニュー、フィルター、比較動画の同期など |

## 独自ドメインに移すとき

1. `.github/workflows/deploy.yml` の `SITE_URL` を `https://<ドメイン>`、`BASE_PATH` を `/` にする
2. GitHub の Settings → Pages → Custom domain にドメインを入れる
3. Cloudflare の DNS で `CNAME <ドメイン> → naparan.github.io` を追加する
   （apex ドメインなら Cloudflare の CNAME flattening がそのまま使える）
