"use client";

import { useRef, useEffect } from "react";
import { slides } from "@/data/slides";
import gsap from "gsap";

interface AnimatedLayersProps {
  activeIndex: number;
  direction: 1 | -1;
}

export default function AnimatedLayers({ activeIndex, direction }: AnimatedLayersProps) {
  const bgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const modelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prevIndex = useRef(activeIndex);
  const isFirstRender = useRef(true);

  // Initial setup
  useEffect(() => {
    if (!isFirstRender.current) return;
    isFirstRender.current = false;

    slides.forEach((_, i) => {
      const bg = bgRefs.current[i];
      const model = modelRefs.current[i];

      if (i === activeIndex) {
        gsap.set(bg, { opacity: 1, scale: 1 });
        gsap.set(model, { opacity: 1, xPercent: 0, scale: 1, rotation: 0 });
      } else {
        gsap.set(bg, { opacity: 0, scale: 1.08 });
        gsap.set(model, { opacity: 0, xPercent: 0, scale: 0.85, rotation: 0 });
      }
    });
  }, [activeIndex]);

  // Transition with directional rotation
  useEffect(() => {
    if (prevIndex.current === activeIndex) return;
    const prev = prevIndex.current;
    prevIndex.current = activeIndex;

    const rotateOut = direction * -35;
    const rotateIn = direction * 35;
    const slideOut = direction * -50;
    const slideIn = direction * 50;

    const tl = gsap.timeline();

    // OUT
    const outBg = bgRefs.current[prev];
    const outModel = modelRefs.current[prev];

    if (outBg) {
      tl.to(outBg, { opacity: 0, scale: 1.06, duration: 1.2, ease: "power3.inOut" }, 0);
    }
    if (outModel) {
      tl.to(outModel, {
        opacity: 0, xPercent: slideOut, yPercent: -10, scale: 0.7, rotation: rotateOut,
        duration: 1.1, ease: "power3.inOut",
      }, 0);
    }

    // IN
    const inBg = bgRefs.current[activeIndex];
    const inModel = modelRefs.current[activeIndex];

    if (inBg) {
      gsap.set(inBg, { opacity: 0, scale: 1.08 });
      tl.to(inBg, { opacity: 1, scale: 1, duration: 1.4, ease: "power3.inOut" }, 0.2);
    }
    if (inModel) {
      gsap.set(inModel, { opacity: 0, xPercent: slideIn, yPercent: 10, scale: 0.7, rotation: rotateIn });
      tl.to(inModel, {
        opacity: 1, xPercent: 0, yPercent: 0, scale: 1, rotation: 0,
        duration: 1.3, ease: "power3.out",
      }, 0.25);
    }
  }, [activeIndex, direction]);

  return (
    <>
      {/* Background layers */}
      {slides.map((slide, i) => (
        <div
          key={`bg-${i}`}
          ref={(el) => { bgRefs.current[i] = el; }}
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${slide.bg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            willChange: "transform, opacity",
          }}
        >
          <div className="absolute inset-0 bg-black/5" />
        </div>
      ))}

      {/* Model layers — wrapper centers, inner div gets animated */}
      {slides.map((slide, i) => (
        <div
          key={`model-${i}`}
          className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
          style={{ paddingBottom: "12vh" }}
        >
          <div
            ref={(el) => { modelRefs.current[i] = el; }}
            className="flex items-center justify-center"
            style={{ willChange: "transform, opacity" }}
          >
            <img
              src={slide.model}
              alt=""
              className="select-none object-contain"
              style={{
                height: "45vh",
                maxHeight: "400px",
                width: "auto",
                maxWidth: "60vw",
              }}
              draggable={false}
            />
          </div>
        </div>
      ))}
    </>
  );
}
