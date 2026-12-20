/** Prefix a public/ asset path with the GitHub Pages basePath. next/link does this itself; <img> and <a download> do not. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
export function asset(path: string) {
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
