"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import Navbar from "@/components/Navbar";
import AnimatedLayers from "@/components/AnimatedLayers";
import ThemeContent from "@/components/ThemeContent";
import ArcNavigation from "@/components/ArcNavigation";
import LoadingScreen from "@/components/LoadingScreen";
import { slides } from "@/data/slides";
import { preloadSlideImages } from "@/lib/utils";
import gsap from "gsap";

export default function HeroScene() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    preloadSlideImages(slides);
  }, []);

  useEffect(() => {
    if (!containerRef.current || isLoading) return;
    gsap.fromTo(
      containerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5, ease: "power2.out" }
    );
  }, [isLoading]);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleSelect = useCallback(
    (index: number) => {
      if (index === activeIndex || isTransitioning) return;
      setIsTransitioning(true);
      // Determine direction: clockwise (1) if new index > current, anticlockwise (-1) otherwise
      setDirection(index > activeIndex ? 1 : -1);
      setActiveIndex(index);
      setTimeout(() => setIsTransitioning(false), 1400);
    },
    [activeIndex, isTransitioning]
  );

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        const next = (activeIndex + 1) % slides.length;
        setDirection(1);
        handleSelect(next);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        const prev = (activeIndex - 1 + slides.length) % slides.length;
        setDirection(-1);
        handleSelect(prev);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, handleSelect]);

  // Swipe gesture support
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (!touchStart.current) return;
      const dx = e.changedTouches[0].clientX - touchStart.current.x;
      const dy = e.changedTouches[0].clientY - touchStart.current.y;
      touchStart.current = null;

      // Only trigger if horizontal swipe is dominant and long enough
      if (Math.abs(dx) < 50 || Math.abs(dy) > Math.abs(dx)) return;

      if (dx < 0) {
        // Swiped left → next slide
        const next = (activeIndex + 1) % slides.length;
        setDirection(1);
        handleSelect(next);
      } else {
        // Swiped right → previous slide
        const prev = (activeIndex - 1 + slides.length) % slides.length;
        setDirection(-1);
        handleSelect(prev);
      }
    },
    [activeIndex, handleSelect]
  );

  return (
    <>
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
      <div
        ref={containerRef}
        className="relative w-screen h-screen overflow-hidden bg-black"
        style={{ opacity: 0 }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatedLayers activeIndex={activeIndex} direction={direction} />

        <div className="absolute inset-0 z-[5] pointer-events-none bg-gradient-to-t from-black/30 via-transparent to-black/10" />

        <Navbar />

        <ThemeContent activeIndex={activeIndex} />

        {/* Order Now button — positioned in the free space between model and arc nav */}
        <div className="absolute z-30 left-0 right-0 bottom-[13%] md:bottom-[18%] flex justify-center">
          <button className="px-8 py-3 md:px-10 md:py-3.5 border border-white/40 text-white text-[10px] md:text-xs tracking-[0.35em] uppercase font-light backdrop-blur-sm bg-white/5 transition-all duration-500 hover:bg-white/15 hover:border-white/70 hover:tracking-[0.45em] active:scale-95">
            Order Now
          </button>
        </div>

        <ArcNavigation activeIndex={activeIndex} onSelect={handleSelect} />
      </div>
    </>
  );
}
