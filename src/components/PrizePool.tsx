"use client";

import { useEffect, useRef, useState, useCallback } from "react";

export default function PrizePool() {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const TARGET = 1000000;
  const DURATION = 2500; // 2.5 seconds

  const easeOutQuart = (t: number): number => {
    return 1 - Math.pow(1 - t, 4);
  };

  const animateCount = useCallback(() => {
    const startTime = performance.now();

    const updateCount = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / DURATION, 1);
      const easedProgress = easeOutQuart(progress);
      const currentCount = Math.floor(easedProgress * TARGET);

      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        setCount(TARGET);
      }
    };

    requestAnimationFrame(updateCount);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setIsVisible(true);
          setHasAnimated(true);
          animateCount();
        }
      },
      { threshold: 0.3 }
    );

    const section = sectionRef.current;
    if (section) {
      observer.observe(section);
    }

    return () => {
      if (section) {
        observer.unobserve(section);
      }
    };
  }, [hasAnimated, animateCount]);

  const formatNumber = (num: number): string => {
    return num.toLocaleString("en-IN");
  };

  // Generate sparkle positions
  const sparkles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    left: `${10 + Math.random() * 80}%`,
    top: `${10 + Math.random() * 80}%`,
    delay: `${Math.random() * 2}s`,
  }));

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-28 md:py-36 section-container overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className={`w-[500px] h-[500px] rounded-full bg-gradient-radial from-[rgba(201,162,39,0.08)] via-[rgba(201,162,39,0.02)] to-transparent blur-3xl transition-opacity duration-1000 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      {/* Sparkles */}
      {isVisible &&
        sparkles.map((sparkle) => (
          <div
            key={sparkle.id}
            className="sparkle"
            style={{
              left: sparkle.left,
              top: sparkle.top,
              animationDelay: sparkle.delay,
            }}
          />
        ))}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Section Title */}
        <h2
          className={`text-[#8b7355] text-sm sm:text-base tracking-[0.3em] uppercase mb-6 sm:mb-8 scroll-reveal ${
            isVisible ? "visible" : ""
          }`}
        >
          Total Prize Pool
        </h2>

        {/* Prize Amount */}
        <div className="relative inline-block">
          {/* Rupee symbol */}
          <span
            className={`gold-glow-intense text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mr-2 ${
              isVisible && count === TARGET ? "count-glow" : ""
            }`}
          >
            ₹
          </span>

          {/* Animated number */}
          <span
            className={`gold-glow-intense text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-wider ${
              isVisible && count === TARGET ? "count-glow" : ""
            }`}
          >
            {formatNumber(count)}
          </span>
        </div>

        {/* Subtitle */}
        <p
          className={`mt-6 sm:mt-8 text-[#d4c5a9] text-base sm:text-lg md:text-xl tracking-[0.15em] scroll-reveal ${
            isVisible ? "visible" : ""
          }`}
          style={{ transitionDelay: "0.3s" }}
        >
          Worth of Prizes & Rewards
        </p>

        {/* Decorative elements */}
        <div className="mt-12 sm:mt-16 flex items-center justify-center">
          <div className="w-8 h-px bg-[#c9a227]/30" />
          <div className="w-2 h-2 mx-3 bg-[#c9a227] rotate-45" />
          <div className="w-16 h-px bg-gradient-to-r from-[#c9a227] to-transparent" />
          <div className="mx-4 text-[#c9a227] text-2xl">✦</div>
          <div className="w-16 h-px bg-gradient-to-l from-[#c9a227] to-transparent" />
          <div className="w-2 h-2 mx-3 bg-[#c9a227] rotate-45" />
          <div className="w-8 h-px bg-[#c9a227]/30" />
        </div>
      </div>
    </section>
  );
}

