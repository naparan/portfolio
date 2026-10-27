import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// 管理画面 (Pages CMS) は空欄を "" や null で書き出すことがあるので、未入力として扱う。
const blank = <T extends z.ZodType>(schema: T) =>
  z.preprocess((v) => (v === "" || v === null ? undefined : v), schema);

// 作品 1 件 = src/content/works/ の Markdown 1 ファイル。
// 項目を増減するときは .pages.yml の fields も合わせて直すこと（管理画面の入力欄になる）。
const works = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/works" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.enum(["program", "cg", "other"]),
      date: z.coerce.date(),
      // 同じ日付の作品の並び順。小さいほど前。
      order: blank(z.number().default(0)),
      // 手元の画像のパス、または外部の画像 URL（Scratch のサムネイルなど。外部 URL は最適化されない）
      thumbnail: blank(z.union([z.url(), image()]).optional()),
      thumbnailAlt: blank(z.string().default("")),
      // サムネイルをクリックしたときの飛び先（YouTube など）
      link: blank(z.url().optional()),
      // サムネイル右上の小さなラベル（例: "YouTube 2:27"）
      badge: blank(z.string().optional()),
      // public/media/works/ に置いた動画。2 本以上なら並べて同時再生する。
      videos: blank(
        z
          .array(
            z.object({
              src: z.string(),
              poster: blank(image().optional()),
              caption: blank(z.string().optional()),
            }),
          )
          .default([]),
      ),
      wide: blank(z.boolean().default(false)),
      draft: blank(z.boolean().default(false)),
    }),
});

export const collections = { works };
