"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Shield, Zap, Crown,Globe, Users, Lock } from "lucide-react";
import StorytellingSection from "./whyBlack";
import { useState } from "react";
import RequestAccessModal from "./contactForm";
import StorytellingSection3 from "./whoQualifies";
import { ToastMessage } from "@/components/ToastMessage";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

type Props = {
    onRequestAccess: () => void;
    images: string[]; 
  };


export default function EscrowpayBlack({ onRequestAccess, images }: Props) {
    const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="relative bg-black text-white overflow-hidden">
    <ToastMessage />
      <div className="container p-0">

        {/* Storytelling Section 1 */}
        <StorytellingSection/>
        <div className="relative w-full flex justify-center my-8 md:my-16">
              <div className="h-[2px] w-3/4 bg-gradient-to-r from-transparent via-yellow-500 to-transparent" />
            </div>

        <section
          className="relative py-20 bg-center bg-no-repeat bg-fixed"
          style={{ backgroundImage: "url('/media/bg-2.png')",  backgroundSize: "contain" }}
        >
            {/* Dark Overlay */}
            <div className="absolute inset-0 "></div>
        
          {/* Content */}
            <div className="relative max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1  gap-12 items-center">
  
            {/* LEFT CONTENT */}

            <div className="col-span-1 flex justify-center">
              <Image
                src="/media/image-4.png"
                alt="CYRA Development"
                width={500}
                height={500}
                className="w-auto max-h-[300px] md:max-h-[500px] object-contain rounded-xl shadow-2xl"
              />
            </div>
        
  
            {/* RIGHT IMAGE */}
    
          <div className="col-span-1">
            {/* STATS */}
            <section className="py-16">
              <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
                {[
                  ["100+ Years", "Experience"],
                  ["USD 6Bn+", "Contracts"],
                  ["100Mn+ sft", "Developed Area"],
                  ["USD 12Bn+", "Revenue"],
                  ["10,000+", "Units Sold"],
                  ["4Mn+ sft", "Ongoing"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <h3 className="text-2xl font-bold ">{value}</h3>
                    <p className="text-2xl font-bold text-slate-300">{label}</p>
                  </div>
                ))}
              </div>
            </section>

          </div>
        
            </div>
          </div>
        </section>
        <div className="relative w-full flex justify-center my-8 md:my-16">
              <div className="h-[2px] w-3/4 bg-gradient-to-r from-transparent via-yellow-500 to-transparent" />
        </div>

        <section
          className="relative py-20 bg-center bg-no-repeat "
        >
            {/* Dark Overlay */}
            <div className="absolute inset-0 "></div>
        
          {/* Content */}
            <div className="relative max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1  gap-12 items-center">
  
            {/* LEFT CONTENT */}

            <div className="col-span-1 flex justify-center">
              <Image
                src="/media/network-images.png"
                alt="CYRA Development"
                width={1200}
                height={1200}
                className="w-auto max-h-[1200px]   object-contain rounded-xl shadow-2xl"
              />
            </div>
        
  
            {/* RIGHT IMAGE */}
    
          <div className="col-span-1">
            {/* STATS */}
            <section className="py-1">
            <div className="max-w-6xl mx-auto px-6 text-center">
       
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 border rounded-xl">
              <h3 className="text-2xl font-bold ">Network Access</h3>
              <p className="text-2xl font-bold text-slate-300">6 Continents</p>
            </div>
            <div className="p-8 border rounded-xl">
              <h3 className="text-2xl font-bold ">5000+ Brokers</h3>
              <p className="text-2xl font-bold text-slate-300">Partners</p>
            </div>
          </div>
        </div>
            </section>

          </div>
        
            </div>
          </div>
        </section>


        <div className="relative w-full flex justify-center my-8 md:my-16">
          <div className="h-[2px] w-3/4 bg-gradient-to-r from-transparent via-yellow-500 to-transparent" />
        </div>
       
        <section
          className="relative py-20 bg-center bg-no-repeat "
        >
            {/* Dark Overlay */}
            <div className="absolute inset-0 "></div>
        
          {/* Content */}
            <div className="relative max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1  gap-12 items-center">
  
            {/* LEFT CONTENT */}

            <div className="col-span-1 flex justify-center">
              <Image
                src="/media/bg-3.png"
                alt="CYRA Development"
                width={1200}
                height={1200}
                className="w-auto max-h-[1200px]   object-contain rounded-xl shadow-2xl"
              />
            </div> 
        
            </div>
          </div>
        </section>


        <div className="relative w-full flex justify-center my-8 md:my-16">
          <div className="h-[2px] w-3/4 bg-gradient-to-r from-transparent via-yellow-500 to-transparent" />
        </div>
       

        <section
          className="relative py-20 bg-center bg-no-repeat "
        >
            {/* Dark Overlay */}
            <div className="absolute inset-0 "></div>
        
          {/* Content */}
            <div className="relative max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 items-center">

                  <div className="col-span-1 flex justify-center">
                    <Image
                      src="/media/image-2.png"
                      alt="CYRA Development"
                      width={1200}
                      height={1200}
                      className="w-auto max-h-[1200px]   object-contain shadow-2xl"
                    />
                  </div> 
                  <div className="col-span-1 flex justify-center">
                    <Image
                      src="/media/image-3.png"
                      alt="CYRA Development"
                      width={1200}
                      height={1200}
                      className="w-auto max-h-[1200px]   object-contain  shadow-2xl"
                    />
                  </div> 
        
            </div>
          </div>
        </section>


        <div className="relative w-full flex justify-center my-8 md:my-16">
          <div className="h-[2px] w-3/4 bg-gradient-to-r from-transparent via-yellow-500 to-transparent" />
        </div>
          {/* VISIONARY LEADERSHIP */}
        <section className="py-10">
          <div className="relative max-w-7xl mx-auto px-6">
            {/* Row 1 */}
            <div className="grid grid-cols-1 md:grid-cols-3 items-left">

              <div className="col-span-1 flex justify-center">
                <div className="max-w-4xl mx-auto px-6 text-left">
                  <h2 className="text-2xl font-bold mb-6">
                  VISIONARY LEADERSHIP
                  </h2>
                  <p className="text-slate-300 leading-relaxed">
                  Dubai is blessed with leadership of HH Sheikh Mohammed who believes that “Änything is possible”. Driven by strong political leadership, Dubai has emerged as a champion of planning and economic growth in the MENA region.
                  </p>
                </div>
              </div> 

              <div className="col-span-1 flex justify-center">
                <div className="max-w-4xl mx-auto px-6 text-left">
                  <h2 className="text-2xl font-bold mb-6">
                  ROBUST INVESTMENT ENVIRONMENT
                  </h2>
                  <p className="text-slate-300 leading-relaxed">
                  Currently placed at rank #3 amongst the most preferred destinations attracting high Foreign Direct Investments
                  </p>
                </div>
              </div> 


              <div className="col-span-1 flex justify-center">
                <div className="max-w-4xl mx-auto px-6 text-left">
                  <h2 className="text-2xl font-bold mb-6">
                  HEALTHIER RETURN ON INVESTMENT
                  </h2>
                  <p className="text-slate-300 leading-relaxed">
                  Dubai offers an average 7-8% rental yield compared to maximum 4% in London, Paris and 2% in Mumbai
                  </p>
                </div>
              </div> 

            </div>
            {/* Row 2 */}
            <div className="grid grid-cols-1 md:grid-cols-3 py-6 items-left">

              <div className="col-span-1 flex justify-center">
                <div className="max-w-4xl mx-auto px-6 text-left">
                  <h2 className="text-2xl font-bold mb-6">
                  HIGH CAPITAL APPRECIATION
                  </h2>
                  <p className="text-slate-300 leading-relaxed">
                  Dubai enjoys 3%-5% real estate capital appreciation annually. Properties in Dubai provide among the world’s best investor returns in terms of appreciation
                  </p>
                </div>
              </div> 

              <div className="col-span-1 flex justify-center">
                <div className="max-w-4xl mx-auto px-6 text-left">
                  <h2 className="text-2xl font-bold mb-6">
                  LOWER SQ.FT. RATES
                  </h2>
                  <p className="text-slate-300 leading-relaxed">
                  USD 1 million buys 162 sqm in Downtown Dubai, 99 sqm in Mumbai, 30 sqm in London, 26 sqm in New York and 20 sqm in Hong Kong
                  </p>
                </div>
              </div> 


              <div className="col-span-1 flex justify-center">
                <div className="max-w-4xl mx-auto px-6 text-left">
                  <h2 className="text-2xl font-bold mb-6">
                  NO ANNUAL PROPERTY TAXES
                  </h2>
                  <p className="text-slate-300 leading-relaxed">
                  Dubai’s tax-free status makes rental income more profitable due to the absence of taxes
                  </p>
                </div>
              </div> 

            </div>
            {/* Row 2 */}
            <div className="grid grid-cols-1 md:grid-cols-3 py-6 items-left">

              <div className="col-span-1 flex justify-center">
                <div className="max-w-4xl mx-auto px-6 text-left">
                  <h2 className="text-2xl font-bold mb-6">
                  STRICT RERA NORMS
                  </h2>
                  <p className="text-slate-300 leading-relaxed">
                  Real Estate Regulatory Agency enforces stringent policies and regulations to protect property investors and ensure a highly transparent investment environment
                  </p>
                </div>
              </div> 

              <div className="col-span-1 flex justify-center">
                <div className="max-w-4xl mx-auto px-6 text-left">
                  <h2 className="text-2xl font-bold mb-6">
                  WORLD EXPO ACCELERATED INVESTMENTS
                  </h2>
                  <p className="text-slate-300 leading-relaxed">
                  As the host city for the world Expo which ended in March 2022, has cemented Dubai at the top of Global Destinations resulting in an influx of new residents and an increase in property demand
                  </p>
                </div>
              </div> 


              <div className="col-span-1 flex justify-center">
                <div className="max-w-4xl mx-auto px-6 text-left">
                  <h2 className="text-2xl font-bold mb-6">
                  PARAMOUNT SAFETY
                  </h2>
                  <p className="text-slate-300 leading-relaxed">
                  UAE is ranked #2 in the Highest Law & Order Index, deeming it the second safest city in the world after Norway
                  </p>
                </div>
              </div> 

            </div>
            {/* Row 2 */}
            <div className="grid grid-cols-1 md:grid-cols-3 py-6 items-left">

              <div className="col-span-1 flex justify-center">
                <div className="max-w-4xl mx-auto px-6 text-left">
                  <h2 className="text-2xl font-bold mb-6">
                  HUB FOR REGIONAL HEADQUARTERS
                  </h2>
                  <p className="text-slate-300 leading-relaxed">
                  With excellent connectivity to the rest of the world, Dubai is the preferred destination for Multi-National Companies and professionals from across the world.
                  </p>
                </div>
              </div> 

              <div className="col-span-1 flex justify-center">
                <div className="max-w-4xl mx-auto px-6 text-left">
                  <h2 className="text-2xl font-bold mb-6">
                  MINISTRY OF HAPPINESS & TOLERANCE
                  </h2>
                  <p className="text-slate-300 leading-relaxed">
                  UAE being one of the few countries that enforces inclusivity by creating & driving policy thereby making sustainable and aggressive strides to become a serious participant in the world economy
                  </p>
                </div>
              </div> 


              <div className="col-span-1 flex justify-center">
                <div className="max-w-4xl mx-auto px-6 text-left">
                  <h2 className="text-2xl font-bold mb-6">
                  COHERENT DIVERSITY & GOLDEN VISA
                  </h2>
                  <p className="text-slate-300 leading-relaxed">
                  People from over 190 countries call Dubai home today, living together with peace and harmony. With the advent of Golden Visa, Dubai has become an enticing hub for investors, medical professionals, engineers & IT professionals
                  </p>
                </div>
              </div> 

            </div>
          </div>
      </section>

      </div>
    <RequestAccessModal
      isOpen={isModalOpen}
      onClose={() => setIsModalOpen(false)}
    />
    </section>
  );
}
