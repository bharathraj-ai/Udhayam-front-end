"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Create floating particles
    const section = sectionRef.current;
    if (!section) return;

    const particleContainer = section.querySelector(".particle-container");
    if (!particleContainer) return;

    const particles: HTMLDivElement[] = [];
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("div");
      particle.className = "particle";
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.animationDelay = `${Math.random() * 10}s`;
      particle.style.animationDuration = `${10 + Math.random() * 10}s`;
      particleContainer.appendChild(particle);
      particles.push(particle);
    }

    return () => {
      particles.forEach((p) => p.remove());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden section-container"
    >
      {/* Particle container */}
      <div className="particle-container absolute inset-0 pointer-events-none" />

      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(5,5,8,0.3)] to-[rgba(5,5,8,0.8)]" />

      {/* Magical radial glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-gradient-radial from-[rgba(201,162,39,0.05)] via-transparent to-transparent blur-3xl" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
        {/* KIT_CBE */}
        <h2 className="hero-animate hero-animate-delay-1 text-[#8b7355] text-base sm:text-lg md:text-xl tracking-[0.3em] uppercase mb-4 sm:mb-6">
          KIT_CBE
        </h2>

        {/* UDHAYAM Logo */}
        <div className="hero-animate hero-animate-delay-2 mb-4 sm:mb-6">
          <Image
            src="/logo.png"
            alt="UDHAYAM 2K26 Logo"
            width={800}
            height={400}
            className="h-[50vh] w-auto object-contain mx-auto"
            priority
          />
        </div>

        {/* Date */}
        <p className="hero-animate hero-animate-delay-3 text-[#d4c5a9] text-lg sm:text-xl md:text-2xl lg:text-3xl tracking-[0.2em] uppercase">
          MARCH 5–6th
        </p>

        {/* Decorative line */}
        <div className="hero-animate hero-animate-delay-3 mt-8 sm:mt-12 flex items-center justify-center">
          <div className="w-16 sm:w-24 h-px bg-gradient-to-r from-transparent via-[#c9a227] to-transparent" />
          <div className="w-2 h-2 mx-4 rotate-45 border border-[#c9a227]" />
          <div className="w-16 sm:w-24 h-px bg-gradient-to-r from-transparent via-[#c9a227] to-transparent" />
        </div>
      </div>

    </section>
  );
}

