"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Shield, Zap, Crown } from "lucide-react";

const storyPoints = [
  {
    id: 1,
    text: "Unbroken liquidity with 24×7 settlement rails",
    icon: Shield,
    image: "/black/hero-1.jpg",
  },
  {
    id: 2,
    text: "Fintech agility with bank-grade fiduciary security",
    icon: Zap,
    image: "/black/hero-4.jpg",
  },
  {
    id: 3,
    text: "Private-banker style dedicated oversight",
    icon: Crown,
    image: "/black/hero-5.jpg",
  },
];

export default function StorytellingSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-cycle
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % storyPoints.length);
    }, 5000); // slower cycle for elegance
    return () => clearInterval(interval);
  }, []);

  return (
    <section
    className="relative py-20 bg-center bg-no-repeat bg-fixed"
    style={{ backgroundImage: "url('/media/bg-1.png')",  backgroundSize: "cover" }}
  >
    {/* Dark Overlay */}
    <div className="absolute inset-0 bg-black/70"></div>
  
    {/* Content */}
    <div className="relative max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
  
        {/* LEFT CONTENT */}
        <div className="col-span-1">
          <h3 className="md:text-3xl text-2xl font-serif text-center font-semibold goldenColor mb-6">
            Our Story
          </h3>
  
          <p className="text-lg text-gray-300 mb-6 leading-relaxed text-justify">
            We, at CYRA Real Estate Development LLC, strive towards bringing a sense of
            wholeness deep into all of our lives through environmentally sustainable
            living spaces and communities that are built with customer centricity and
            ethics at its core.
          </p>
  
          <p className="text-lg text-gray-300 mb-6 leading-relaxed text-justify">
            Whether it is crafting the world’s most luxurious residences or giving an
            iconic address—adding a glittering icon to the city’s skyline or creating
            designer residences and offices with the highest livability quotient—we at
            CYRA have been transforming the way we live and work with world-class
            developments across Central Asia, Europe, and the Middle East.
          </p>
  
          <p className="text-lg text-gray-300 leading-relaxed text-justify">
            Our passion is to create landmarks that meet the highest global standards,
            built on a legacy of trust and designed as self-contained ecosystems with
            great outdoor spaces, robust infrastructure, and unmatched service.
          </p>
        </div>
  
        {/* RIGHT IMAGE */}
        <div className="col-span-1 flex justify-center">
          <Image
            src="/media/image-1.png"
            alt="CYRA Development"
            width={500}
            height={500}
            className="w-auto max-h-[300px] md:max-h-[500px] object-contain rounded-xl shadow-2xl"
          />
        </div>
  
      </div>
    </div>
  </section>
  
  );
}
