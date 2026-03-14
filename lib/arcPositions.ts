/**
 * Calculate positions for items distributed along a semicircular arc.
 * The arc sits at the bottom of the viewport.
 *
 * @param count - Number of items on the arc
 * @param activeIndex - Currently active item index
 * @param radius - Radius of the semicircle in pixels
 * @param centerX - X center of the arc (typically viewport center)
 * @param centerY - Y center of the arc (below viewport bottom for a bottom-arc feel)
 */

export interface ArcPoint {
  x: number;
  y: number;
  angle: number;
  scale: number;
  opacity: number;
}

/**
 * Distributes items along a bottom semicircle.
 * Angles go from ~200° to ~340° (a bottom arc spanning roughly 140°).
 * The active item is centered at 270° (bottom center).
 */
export function getArcPositions(
  count: number,
  activeIndex: number,
  radius: number,
  centerX: number,
  centerY: number
): ArcPoint[] {
  const points: ArcPoint[] = [];
  // Total arc span in degrees — tighter on mobile
  const arcSpan = typeof window !== "undefined" && window.innerWidth < 640 ? 90 : 140;
  // Start angle (left side of arc)
  const startAngle = 200;
  // The angle step between items
  const step = arcSpan / (count - 1);

  // We want the active item at the center (270°).
  // Calculate the offset needed to center the active item.
  const activeNaturalAngle = startAngle + activeIndex * step;
  const centerAngle = 270;
  const offset = centerAngle - activeNaturalAngle;

  for (let i = 0; i < count; i++) {
    const angle = startAngle + i * step + offset;
    const rad = (angle * Math.PI) / 180;

    const x = centerX + radius * Math.cos(rad);
    const y = centerY + radius * Math.sin(rad);

    // Active item is larger and fully opaque
    const isActive = i === activeIndex;
    const distFromCenter = Math.abs(angle - centerAngle);
    const normalizedDist = distFromCenter / (arcSpan / 2);
    const scale = isActive ? 1 : 0.65 + 0.2 * (1 - normalizedDist);
    const opacity = isActive ? 1 : 0.5 + 0.3 * (1 - normalizedDist);

    points.push({ x, y, angle, scale, opacity });
  }

  return points;
}

/**
 * Responsive arc configuration
 */
export function getArcConfig(viewportWidth: number, viewportHeight: number) {
  if (viewportWidth < 640) {
    // Mobile — much smaller radius, buttons close together near bottom
    return {
      radius: viewportWidth * 0.42,
      centerX: viewportWidth / 2,
      centerY: viewportHeight + viewportWidth * 0.08,
      itemSize: 48,
    };
  } else if (viewportWidth < 1024) {
    // Tablet
    return {
      radius: viewportWidth * 0.5,
      centerX: viewportWidth / 2,
      centerY: viewportHeight + viewportWidth * 0.15,
      itemSize: 54,
    };
  } else {
    // Desktop
    return {
      radius: viewportWidth * 0.55,
      centerX: viewportWidth / 2,
      centerY: viewportHeight + viewportWidth * 0.15,
      itemSize: 76,
    };
  }
}
