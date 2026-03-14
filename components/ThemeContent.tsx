"use client";

import { useRef, useEffect, forwardRef, useImperativeHandle } from "react";
import { slides } from "@/data/slides";
import gsap from "gsap";

export interface ThemeContentHandle {
  getTitleEl: () => HTMLHeadingElement | null;
  getSubtitleEl: () => HTMLParagraphElement | null;
  getCtaEl: () => HTMLButtonElement | null;
}

interface ThemeContentProps {
  activeIndex: number;
}

const ThemeContent = forwardRef<ThemeContentHandle, ThemeContentProps>(
  function ThemeContent({ activeIndex }, ref) {
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const ctaRef = useRef<HTMLButtonElement>(null);
    const prevIndex = useRef(activeIndex);

    useImperativeHandle(ref, () => ({
      getTitleEl: () => titleRef.current,
      getSubtitleEl: () => subtitleRef.current,
      getCtaEl: () => ctaRef.current,
    }));

    const slide = slides[activeIndex];

    useEffect(() => {
      if (prevIndex.current === activeIndex) return;
      prevIndex.current = activeIndex;

      const els = [titleRef.current, subtitleRef.current, ctaRef.current].filter(
        Boolean
      ) as HTMLElement[];

      // Animate text in
      gsap.fromTo(
        els,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          delay: 0.4,
        }
      );
    }, [activeIndex]);

    return (
      <div className="absolute z-20 left-0 right-0 top-[60px] md:top-0 flex flex-col items-center justify-start h-auto md:h-full px-6 md:px-16 lg:px-24 pt-4 md:pt-24">
        <div className="max-w-xl text-center">
          {/* Decorative line */}
          <div className="w-8 h-px bg-white/30 mb-3 mx-auto" />

          <h2
            ref={titleRef}
            className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-extralight text-white leading-[1.1] tracking-tight"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {slide.title}
          </h2>

          <p
            ref={subtitleRef}
            className="mt-2 md:mt-5 text-[11px] md:text-sm text-white/60 font-light tracking-wide max-w-xs mx-auto leading-relaxed"
          >
            {slide.subtitle}
          </p>

          <button
            ref={ctaRef}
            className="mt-3 md:mt-8 group relative inline-flex items-center gap-2 text-[10px] md:text-xs tracking-[0.3em] uppercase text-white font-light"
          >
            <span className="relative">
              {slide.cta}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-white/60 transition-all duration-700 group-hover:w-full" />
            </span>
            <svg
              className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </div>
      </div>
    );
  }
);

export default ThemeContent;
