export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a public asset path for a GitHub Pages project-site base path. */
export function asset(path: string): string {
  return `${basePath}${path}`;
}

export const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://evilcultist.github.io";

/** Absolute site URL including the base path, without a trailing slash. */
export const siteUrl = `${siteOrigin}${basePath}`;

/** Absolute URL for a route or asset path. */
export function absoluteUrl(path: string): string {
  return `${siteOrigin}${basePath}${path}`;
}
