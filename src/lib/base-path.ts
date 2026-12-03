/**
 * Next prefixes basePath onto <Link> and next/image automatically, but not
 * onto raw <a href> or download attributes — those go through here.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBase(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}
