"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import { slides } from "@/data/slides";
import { getArcPositions, getArcConfig } from "@/lib/arcPositions";
import gsap from "gsap";

interface ArcNavigationProps {
  activeIndex: number;
  onSelect: (index: number) => void;
}

export default function ArcNavigation({
  activeIndex,
  onSelect,
}: ArcNavigationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [dimensions, setDimensions] = useState({ w: 1200, h: 800 });

  // Track viewport dimensions
  useEffect(() => {
    const update = () => {
      setDimensions({ w: window.innerWidth, h: window.innerHeight });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const animateToPositions = useCallback(() => {
    const config = getArcConfig(dimensions.w, dimensions.h);
    const positions = getArcPositions(
      slides.length,
      activeIndex,
      config.radius,
      config.centerX,
      config.centerY
    );

    const containerRect = containerRef.current?.getBoundingClientRect();
    if (!containerRect) return;

    itemRefs.current.forEach((item, i) => {
      if (!item || !positions[i]) return;

      // Convert absolute arc positions to positions relative to the container
      const relX = positions[i].x - containerRect.left - config.itemSize / 2;
      const relY = positions[i].y - containerRect.top - config.itemSize / 2;

      gsap.to(item, {
        x: relX,
        y: relY,
        scale: i === activeIndex ? 1.15 : positions[i].scale,
        opacity: positions[i].opacity,
        duration: 1.2,
        ease: "power4.inOut",
      });
    });
  }, [activeIndex, dimensions]);

  // Animate on active change or resize
  useEffect(() => {
    // Small delay to ensure refs are ready
    const timeout = setTimeout(animateToPositions, 50);
    return () => clearTimeout(timeout);
  }, [animateToPositions]);

  const config = getArcConfig(dimensions.w, dimensions.h);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-40 pointer-events-none"
      style={{ overflow: "hidden" }}
    >
      {slides.map((slide, i) => (
        <button
          key={i}
          ref={(el) => { itemRefs.current[i] = el; }}
          onClick={() => onSelect(i)}
          className={`absolute pointer-events-auto cursor-pointer rounded-full transition-shadow duration-700
            ${
              i === activeIndex
                ? "ring-2 ring-white/50 shadow-lg shadow-white/10"
                : "ring-1 ring-white/15 hover:ring-white/30"
            }
          `}
          style={{
            width: config.itemSize,
            height: config.itemSize,
            top: 0,
            left: 0,
            willChange: "transform",
            backgroundImage: `url(${slide.logo})`,
            backgroundColor: "rgba(0,0,0,0.5)",
            backgroundSize: "60%",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backdropFilter: "blur(8px)",
          }}
          aria-label={`View ${slide.title}`}
        >
          {/* Active indicator dot */}
          {i === activeIndex && (
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white/80" />
          )}
        </button>
      ))}

      {/* Slide counter */}
      <div
        className="pointer-events-none absolute text-white/40 text-[10px] tracking-[0.3em] uppercase font-light"
        style={{
          bottom: "1%",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      >
        <span className="text-white/80">{String(activeIndex + 1).padStart(2, "0")}</span>
        <span className="mx-2">/</span>
        <span>{String(slides.length).padStart(2, "0")}</span>
      </div>
    </div>
  );
}
