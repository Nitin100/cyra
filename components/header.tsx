"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import RequestAccessModal from "./contactForm";


export function BlackHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-11 transition-all duration-300 ${
        isScrolled ? "bg-black shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 xl:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Logos */}
          <div className="flex items-center">
            <Link href="/">
              <Image
                src="/media/cyra-logo.png"
                alt="Logo"
                width={200}
                height={80}
                className="h-12 w-auto"
              />
            </Link>
            <div className="w-4"></div>
            
          </div>

          <div className="flex items-center justify-between gap-6">
            {/* Desktop Button */}
            <div className="hidden lg:flex items-center space-x-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="headerApplyNow text-white flex items-center justify-center gap-4 ml-4 w-max whitespace-nowrap"
              >
                <span>GET IN TOUCH</span>
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>


      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden py-4 bg-black shadow-md max-h-[90vh] text-center">
          <div className="container mx-auto px-4 flex flex-col space-y-3 text-center">
          
            <a href="#">
            <button
              onClick={() => setIsModalOpen(true)}
              className="headerApplyNow text-white text-center gap-4 ml-4 w-max whitespace-nowrap"
            >
              <span>GET IN TOUCH</span>
            </button>
            </a>
          </div>
        </div>
      )}
      <RequestAccessModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </header>
  );
}
