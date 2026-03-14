import gsap from "gsap";

/**
 * Premium easing curves for luxury feel
 */
export const EASE = {
  smooth: "power3.inOut",
  smoothOut: "power3.out",
  smoothIn: "power3.in",
  premium: "power4.inOut",
  gentle: "power2.inOut",
  snap: "back.out(1.2)",
} as const;

/**
 * Standard durations
 */
export const DURATION = {
  fast: 0.4,
  normal: 0.8,
  slow: 1.2,
  cinematic: 1.6,
} as const;

/**
 * Create the main theme transition timeline.
 * Animates out the current theme layers and animates in the new ones.
 */
export function createThemeTransition(
  outgoing: {
    bg?: HTMLElement | null;
    model?: HTMLElement | null;
    logo?: HTMLElement | null;
    title?: HTMLElement | null;
    subtitle?: HTMLElement | null;
    cta?: HTMLElement | null;
  },
  incoming: {
    bg?: HTMLElement | null;
    model?: HTMLElement | null;
    logo?: HTMLElement | null;
    title?: HTMLElement | null;
    subtitle?: HTMLElement | null;
    cta?: HTMLElement | null;
  }
): gsap.core.Timeline {
  const tl = gsap.timeline();

  // --- Animate OUT ---
  // Background fades and scales slightly
  if (outgoing.bg) {
    tl.to(
      outgoing.bg,
      {
        opacity: 0,
        scale: 1.08,
        duration: DURATION.cinematic,
        ease: EASE.smooth,
      },
      0
    );
  }

  // Model slides out and fades
  if (outgoing.model) {
    tl.to(
      outgoing.model,
      {
        opacity: 0,
        x: -60,
        scale: 0.95,
        duration: DURATION.slow,
        ease: EASE.smooth,
      },
      0
    );
  }

  // Logo fades with subtle rotation
  if (outgoing.logo) {
    tl.to(
      outgoing.logo,
      {
        opacity: 0,
        y: 20,
        rotate: -3,
        duration: DURATION.normal,
        ease: EASE.smooth,
      },
      0
    );
  }

  // Text stagger out
  const textOut = [outgoing.title, outgoing.subtitle, outgoing.cta].filter(
    Boolean
  );
  if (textOut.length > 0) {
    tl.to(
      textOut,
      {
        opacity: 0,
        y: -30,
        duration: DURATION.normal,
        ease: EASE.smooth,
        stagger: 0.06,
      },
      0
    );
  }

  // --- Animate IN (overlapping with out for premium crossfade) ---
  const inStart = 0.3;

  // Background fades in with scale
  if (incoming.bg) {
    gsap.set(incoming.bg, { opacity: 0, scale: 1.1 });
    tl.to(
      incoming.bg,
      {
        opacity: 1,
        scale: 1,
        duration: DURATION.cinematic,
        ease: EASE.smooth,
      },
      inStart
    );
  }

  // Model slides in
  if (incoming.model) {
    gsap.set(incoming.model, { opacity: 0, x: 60, scale: 1.05 });
    tl.to(
      incoming.model,
      {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: DURATION.slow,
        ease: EASE.smoothOut,
      },
      inStart + 0.15
    );
  }

  // Logo fades in
  if (incoming.logo) {
    gsap.set(incoming.logo, { opacity: 0, y: -20, rotate: 3 });
    tl.to(
      incoming.logo,
      {
        opacity: 1,
        y: 0,
        rotate: 0,
        duration: DURATION.normal,
        ease: EASE.smoothOut,
      },
      inStart + 0.2
    );
  }

  // Text stagger in
  const textIn = [incoming.title, incoming.subtitle, incoming.cta].filter(
    Boolean
  );
  if (textIn.length > 0) {
    gsap.set(textIn, { opacity: 0, y: 30 });
    tl.to(
      textIn,
      {
        opacity: 1,
        y: 0,
        duration: DURATION.normal,
        ease: EASE.smoothOut,
        stagger: 0.1,
      },
      inStart + 0.3
    );
  }

  return tl;
}

/**
 * Animate arc navigation items to their new positions
 */
export function animateArcItems(
  items: HTMLElement[],
  positions: { x: number; y: number; scale: number; opacity: number }[]
): gsap.core.Timeline {
  const tl = gsap.timeline();

  items.forEach((item, i) => {
    if (positions[i]) {
      tl.to(
        item,
        {
          x: positions[i].x,
          y: positions[i].y,
          scale: positions[i].scale,
          opacity: positions[i].opacity,
          duration: DURATION.slow,
          ease: EASE.premium,
        },
        0
      );
    }
  });

  return tl;
}

/**
 * Initial entrance animation for the page load
 */
export function createEntranceAnimation(elements: {
  bg?: HTMLElement | null;
  model?: HTMLElement | null;
  logo?: HTMLElement | null;
  title?: HTMLElement | null;
  subtitle?: HTMLElement | null;
  cta?: HTMLElement | null;
  arcItems?: HTMLElement[];
}): gsap.core.Timeline {
  const tl = gsap.timeline({ delay: 0.3 });

  if (elements.bg) {
    gsap.set(elements.bg, { opacity: 0, scale: 1.15 });
    tl.to(
      elements.bg,
      {
        opacity: 1,
        scale: 1,
        duration: 2,
        ease: EASE.smooth,
      },
      0
    );
  }

  if (elements.model) {
    gsap.set(elements.model, { opacity: 0, y: 40 });
    tl.to(
      elements.model,
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: EASE.smoothOut,
      },
      0.4
    );
  }

  if (elements.logo) {
    gsap.set(elements.logo, { opacity: 0, scale: 0.9 });
    tl.to(
      elements.logo,
      {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: EASE.smoothOut,
      },
      0.6
    );
  }

  const textEls = [elements.title, elements.subtitle, elements.cta].filter(
    Boolean
  );
  if (textEls.length > 0) {
    gsap.set(textEls, { opacity: 0, y: 30 });
    tl.to(
      textEls,
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: EASE.smoothOut,
        stagger: 0.15,
      },
      0.7
    );
  }

  if (elements.arcItems && elements.arcItems.length > 0) {
    gsap.set(elements.arcItems, { opacity: 0, y: 60 });
    tl.to(
      elements.arcItems,
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: EASE.smoothOut,
        stagger: 0.08,
      },
      0.9
    );
  }

  return tl;
}
