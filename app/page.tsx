"use client";

import { useState } from "react";
import { Globe, TrendingUp, Lock } from "lucide-react";
import { useIsMobile } from "@/hooks/useIsMobile";
import { TrustedByMarqueeBlack } from "@/components/TrustedByMarqueeBlack";
import Image from "next/image";
import RequestAccessModal from "@/components/contactForm";
import EscrowpayBlackSection from "@/components/contentSection";
import DubaiConnectivity from "@/components/DubaiConnectivity";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isMobile = useIsMobile();

  const images = [
    "/black/hero-1.jpg",
    "/black/hero-2.jpg",
    "/black/hero-3.jpg",
    "/black/hero-4.jpg",
    "/black/hero-5.jpg",
  ];


  return (
    <div className="flex flex-col min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative h-screen md:h-[100vh] min-h-[500px] md:min-h-[700px] overflow-hidden bg-gradient-to-b from-black via-neutral-500 to-black">
        <div className="absolute inset-0 w-full h-full">
            <Image
              src="/media/banner-1.png"
              alt="Banner-1"
              width={100}
              height={100}
              className="absolute inset-0 w-full h-full object-cover opacity-100"
              priority
            />

          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_90%,rgba(0,0,0,0.95)_90%)]"></div>
        </div>

        {/* Elegant Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/60 to-black/60"></div>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 px-4 md:px-auto">
             
            <p className="mt-4 text-lg md:text-xl text-gray-300">
              Elevating Safety Into Exclusivity.
            </p>
            <p className="mt-2 text-base md:text-lg goldenColor italic">
              Where Safety Meets Privilege.
            </p>

            <p className="mt-6 max-w-2xl mx-auto text-gray-300">
              With CYRA, trust is not just safeguarded, it’s amplified.
              Private-tier fiduciary services built for India’s largest enterprises
              and global institutions.
              <br /> <span className="font-semibold">It’s always Safe.</span>
            </p>

            <button
              onClick={() => setIsModalOpen(true)}
              className="headerApplyNow mt-8 px-8 py-3 rounded-full text-sm font-semibold uppercase tracking-wider"
            >
              <span>GET IN TOUCH</span>
            </button>
          </div>
          
        
      </section>

      {/* Storyline Section */}
      <section className="relative pt-0 md:pt-10 py-10 bg-black text-white overflow-hidden">
        <div className="container">

          <EscrowpayBlackSection
            images={images}
            onRequestAccess={() => setIsModalOpen(true)}
          />
          <DubaiConnectivity />


        <div className="relative w-full flex justify-center my-8 md:my-16">
          <div className="h-[2px] w-3/4 bg-gradient-to-r from-transparent via-yellow-500 to-transparent" />
        </div>
       
        <section
          className="relative py-20 bg-center bg-no-repeat "
        >
            {/* Dark Overlay */}
            <div className="absolute inset-0 "></div>
        
          {/* Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 px-4 md:px-auto">
            <div className="mt-6 max-w-2xl mx-auto text-gray-300">
              <h2 className="font-semibold" style={{ fontSize: "60px", color:"#4c4747", fontFamily: "Cantata One" }}>ONGOING PROJECTS</h2>
            </div>
          </div>

            <div className="relative mx-auto px-0">
                <div className="grid grid-cols-1  gap-12 items-center">
  
            {/* LEFT CONTENT */}

            <div className="col-span-1 flex justify-center">
              <Image
                src="/media/bg-5.png"
                alt="CYRA Development"
                width={1200}
                height={1200}
                className="w-auto max-h-[1200px]   object-contain shadow-2xl"
              />
            </div> 
        
            </div>
          </div>
        </section>


          {/* Modal */}
          <RequestAccessModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
          />
        </div>
      </section>
    </div>
  );
}
