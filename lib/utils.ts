/**
 * Clamp a number between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Wrap an index within a range (for circular navigation)
 */
export function wrapIndex(index: number, length: number): number {
  return ((index % length) + length) % length;
}

/**
 * Preload an image and return a promise
 */
export function preloadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Preload all slide images
 */
export async function preloadSlideImages(
  slides: { bg: string; model: string; logo: string }[]
): Promise<void> {
  const allSrcs = slides.flatMap((s) => [s.bg, s.model, s.logo]);
  await Promise.allSettled(allSrcs.map(preloadImage));
}
