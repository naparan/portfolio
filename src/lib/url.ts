// サイト内の絶対パスに base を付ける（独自ドメインでは base は "/"）。
// base をサブパス（例: /portfolio）に戻してもそのまま動く。
export function withBase(path: string): string {
  if (/^[a-z]+:\/\//i.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}
