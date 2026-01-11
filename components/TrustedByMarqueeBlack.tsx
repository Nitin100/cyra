"use client";

import React from "react";
import Image from "next/image";

export const TrustedByMarqueeBlack = () => {
  const logos = [
    "/black/logos/kfc.png",
    "/black/logos/amazon.png",
    "/black/logos/flipkart.png",
    "/black/logos/tata.png",
    "/black/logos/heroelectric.png",
    "/black/logos/reliance.png",
    "/black/logos/delhivery.png",
    "/black/logos/oxyzo.png",
    "/black/logos/lntlogo.png",
    "/black/logos/ceat.png",
    "/black/logos/jubilant.png",
  ];

  return (
    // Increased padding-top and bottom
    <section className="bg-transparent overflow-hidden z-15">
        {/* Marquee Effect */}
          <div className="flex items-center py-4 animate-marquee whitespace-nowrap">
            {/* Duplicate images for smooth scrolling */}
            {[...logos, ...logos].map((logo, i) => (
              <div
                key={`logo-${i}`}
                // Responsive margin
                className="mx-6 sm:mx-8 opacity-70 hover:opacity-100 transition-opacity duration-300"
              >
                {/* Responsive height */}
                <Image
                  src={logo}
                  alt={`Partner company ${i + 1}`}
                  width={150}
                  height={40}
                  loading="eager"
                  className="h-8 sm:h-12 w-auto object-contain"
                  priority={i < logos.length}
                />
              </div>
            ))}
      </div>

      {/* Smooth Marquee Effect */}
      <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          display: flex;
          animation: marquee 36s linear infinite;
          width: max-content;
        }
      `}</style>
    </section>
  );
};
