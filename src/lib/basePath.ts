const raw = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Base path for deployments that live under a subdirectory (for example GitHub Pages). */
export const basePath = raw.replace(/\/$/, "");

/** Prefix a public asset path with the deployment base path. */
export function asset(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalized}`;
}
