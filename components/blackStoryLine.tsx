"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import clsx from "clsx";

const cards = [
  {
    id: 0,
    title: "Start Every Journey in Comfort",
    subtitle:
      "Unlock unlimited access to over 1,300+ lounges in 148 countries and 600 cities worldwide. Find your moment of peace, wherever your journey takes you.",
    image: "https://static.timesblack.com/3.0/loungeexperience.jpg",
  },
  {
    id: 1,
    title: "Elevate Every Moment with Curated Gifts",
    subtitle:
      "Elevate every moment with our thoughtfully selected gift cards, offering indulgent grooming experiences and luxurious floral arrangements. A perfect touch of elegance for a life well-lived.",
    image: "https://static.timesblack.com/3.0/timespromiseexperience.jpg",
  },
  {
    id: 2,
    title: "Your World at a Swipe",
    subtitle:
      "Unlock exclusive, privately negotiated rates at premier brands with every swipe. From travel essentials to skincare treatments and fine dining, every detail is thoughtfully curated for your refined lifestyle.",
    image: "https://static.timesblack.com/3.0/cardswipenew3.jpg",
  },
];

export default function StickyCardStack() {
  const [active, setActive] = useState(0);

  // Handle scroll to sync active description
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll(".card-sections");
      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.5 && rect.bottom > 200) {
          setActive(index);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="w-full max-h- flex items-start relative flex-row gap-x-20 p-6">
      {/* Left Card Full View - stacked below each other */}
      <ul className="flex flex-col flex-[13] w-[60%] relative">
        {cards.map((card, index) => (
          <li
            key={card.id}
            className="card-sections relative flex w-full justify-start mb-32"
          >
            <div
              className={clsx(
                "w-full h-[80vh] rounded-xl overflow-hidden transition-all duration-500",
                active === index
                  ? "opacity-100 scale-100"
                  : "opacity-50 scale-95"
              )}
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                className="object-cover"
              />
            </div>
          </li>
        ))}
      </ul>

      {/* Right Descriptions */}
      <div className="relative w-[40%] text-white">
        <ul className="sticky top-1/3 flex flex-col gap-10">
          {cards.map((card, index) => (
            <li
              key={card.id}
              className={clsx(
                "transition-opacity duration-500",
                active === index ? "opacity-100" : "opacity-20"
              )}
            >
              <p className="text-2xl font-medium">{card.title}</p>
              <p className="text-sm mt-2 font-light">{card.subtitle}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
