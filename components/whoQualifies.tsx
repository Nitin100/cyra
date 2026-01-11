"use client";

import { motion } from "framer-motion";
import { Building2, Landmark, Briefcase, Globe2 } from "lucide-react";
import Image from "next/image";


// Card reveal animation
const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      delay: i * 0.25,
      ease: [0.25, 0.1, 0.25, 1], // cubic-bezier for premium smoothness
    },
  }),
};

export default function StorytellingSection3() {
  const items = [
    { text: "Large Corporates & Listed Enterprises", icon: Building2 },
    { text: "Real Estate Developers & Institutional Investors", icon: Landmark },
    { text: "Venture Capital, PE, and Family Offices", icon: Briefcase },
    { text: "High-Value Global Businesses entering India", icon: Globe2 },
  ];

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 relative py-16 md:py-20 overflow-hidden gap-12">
      {/* Title */}
      <div className="col-span-1 flex justify-center md:block">
        <Image
           src="/black/hero-9.jpg"
           alt="Logo"
           width={240}
           height={100}
           className="w-auto max-h-[300px] md:max-h-[500px] object-contain rounded-xl"
         />
      </div>
      <div className="col-span-1">
      <div className="relative text-center mb-16 z-10">
        <h3 className="text-2xl md:text-3xl md:text-4xl font-serif font-semibold goldenColor mb-4">
          Who Qualifies ?
        </h3>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-gray-300 max-w-2xl mx-auto leading-relaxed"
        >
          CYRA is reserved for businesses that demand discretion,
          scale, and trust at the highest levels.
        </motion.p>
      </div>

      {/* Feature Cards */}
      <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 max-w-4xl mx-auto z-10">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <div
              key={i}
              className="relative group rounded-2xl p-4 border flex flex-col items-center text-center goldenBorder"
            >

              <div
                className="w-12 h-12 flex items-center justify-center rounded-full goldenColor shadow-lg mb-1"
              >
                <Icon className="w-8 h-8 goldenColor" />
              </div>

              <h4 className="text-md font-medium text-gray-100 relative z-10">
                {item.text}
              </h4>
            </div>
          );
        })}
      </div>
      </div>
    </section>
  );
}
