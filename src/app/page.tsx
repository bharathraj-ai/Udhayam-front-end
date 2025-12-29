"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import HeroSection from "@/components/HeroSection";
import CountdownTimer from "@/components/CountdownTimer";
import ChiefGuests from "@/components/ChiefGuests";
import PrizePool from "@/components/PrizePool";
import Footer from "@/components/Footer";

// Dynamically import LoadingScreen to avoid hydration issues
const LoadingScreen = dynamic(() => import("@/components/LoadingScreen"), {
  ssr: false,
});

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <>
      {/* Loading Screen */}
      <LoadingScreen onComplete={handleLoadingComplete} />

      {/* Main Content */}
      <div
        className={`transition-opacity duration-1000 ${
          isLoading ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* Hero Section */}
        <HeroSection />

        {/* Countdown Timer */}
        <CountdownTimer />

        {/* Chief Guests Section */}
        <ChiefGuests />

        {/* Prize Pool Section */}
        <PrizePool />

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}
