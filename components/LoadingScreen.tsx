"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  const words = ["MOHAK", "FASHION", "STORE"];
  // Flatten all letters with word boundaries for ref tracking
  const allChars: { char: string; wordIdx: number }[] = [];
  words.forEach((word, wIdx) => {
    word.split("").forEach((char) => {
      allChars.push({ char, wordIdx: wIdx });
    });
  });

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: 0.8,
          ease: "power2.inOut",
          onComplete,
        });
      },
    });

    // Animate the top decorative line
    tl.fromTo(
      lineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.6, ease: "power2.out" },
      0
    );

    // Animate each letter one by one
    lettersRef.current.forEach((letter, i) => {
      if (!letter) return;
      tl.fromTo(
        letter,
        { opacity: 0, y: 25, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.4,
          ease: "power3.out",
        },
        0.3 + i * 0.07
      );
    });

    // Hold for a moment
    tl.to({}, { duration: 0.6 });
  }, [ready, onComplete]);

  let letterIndex = 0;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
    >
      {/* Top decorative line */}
      <div
        ref={lineRef}
        className="w-16 h-px bg-white/30 mb-10"
        style={{ transformOrigin: "center", transform: "scaleX(0)" }}
      />

      {/* Each word on its own line */}
      <div className="flex flex-col items-center gap-3 md:gap-4">
        {words.map((word, wIdx) => (
          <div key={wIdx} className="flex justify-center gap-x-[4px] md:gap-x-[6px]">
            {word.split("").map((char, cIdx) => {
              const idx = letterIndex++;
              return (
                <span
                  key={`${wIdx}-${cIdx}`}
                  ref={(el) => { lettersRef.current[idx] = el; }}
                  className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-[0.35em] uppercase font-extralight"
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    opacity: 0,
                  }}
                >
                  {char}
                </span>
              );
            })}
          </div>
        ))}
      </div>

      {/* Subtle bottom line */}
      <div className="w-8 h-px bg-white/15 mt-10" />
    </div>
  );
}
