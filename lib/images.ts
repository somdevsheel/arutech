/**
 * Serve a resized, compressed copy of a Cloudinary image instead of the original upload.
 * Blog thumbnails are uploaded as ~7 MB PNGs; with f_auto,q_auto and a width they drop to ~150 KB
 * (WebP/AVIF where the browser supports it). Non-Cloudinary URLs are returned unchanged.
 */
export function optimizeImage(url: string | undefined | null, width: number): string | undefined {
  if (!url) return undefined;
  const marker = "/image/upload/";
  const i = url.indexOf(marker);
  if (!url.includes("res.cloudinary.com") || i === -1) return url;
  const rest = url.slice(i + marker.length);
  // Already transformed (e.g. "f_auto,q_auto/..." or "w_800/..."): leave it alone.
  if (/^[a-z]{1,3}_[^/]*\//.test(rest)) return url;
  return `${url.slice(0, i + marker.length)}f_auto,q_auto,w_${width}/${rest}`;
}
