// サイト内の絶対パスに base（例: /portfolio）を付ける。
// 独自ドメインで base が "/" になってもそのまま動く。
export function withBase(path: string): string {
  if (/^[a-z]+:\/\//i.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}
