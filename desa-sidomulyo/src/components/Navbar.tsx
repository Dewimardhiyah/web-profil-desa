import React, { useState, useEffect } from "react";
import { MapPin, Clock, Menu, X, Landmark, GraduationCap, ChevronDown } from "lucide-react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor scrolling to style navigation header beautifully during scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "beranda", label: "Beranda" },
    { id: "berita", label: "Berita Desa" },
    { id: "monografi", label: "Monografi" },
    { id: "tentang", label: "Tentang Desa" },
    { id: "lapak", label: "Lapak Kampung" },
  ];

  return (
    <header id="main-navigation" className="w-full flex flex-col z-40 relative">
      {/* 1. Top Announcement Bar */}
      <div
        id="top-announcement-bar"
        className="w-full bg-[#00533D] text-ivory/90 text-xs py-2 md:py-3 px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-2 border-b border-white/5 font-sans"
      >
        <div id="top-bar-left" className="flex items-center gap-2 tracking-wide font-medium">
          <MapPin className="w-3.5 h-3.5 text-ivory/80 shrink-0" />
          <span>Kecamatan Belitang, Kabupaten OKU Timur, Sumatera Selatan</span>
        </div>
        <div id="top-bar-right" className="flex items-center gap-4 tracking-wide font-mono text-[11px] opacity-95">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-ivory/80 shrink-0" />
            <span>Pelayanan: Senin - Jumat (08.00 - 15.00 WIB)</span>
          </div>
        </div>
      </div>

      {/* 2. Main Sticky Navigation Header */}
      <nav
        id="navbar-sticky-wrapper"
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? "sticky top-0 bg-gov-green shadow-xl py-3 border-b border-white/10"
            : "bg-gov-green py-5"
        }`}
      >
        <div id="navbar-container" className="max-w-[1440px] mx-auto px-4 md:px-8 flex justify-between items-center">
          {/* Brand Identity / Logo */}
          <button
            id="navbar-brand-logo"
            onClick={() => setActiveTab("beranda")}
            className="flex items-center gap-4 text-left group hover:opacity-95 transition-opacity"
          >
            {/* Custom Circular Badge Logo */}
            <div className="w-12 h-12 rounded-full bg-ivory text-gov-green flex items-center justify-center font-bold text-lg shadow-inner-md border-2 border-gov-green-light shrink-0">
              SM
            </div>
            {/* Descriptive title block */}
            <div className="flex flex-col">
              <span className="font-serif text-lg md:text-xl font-bold leading-tight text-ivory tracking-wide">
                Desa Sidomulyo
              </span>
              <span className="font-sans text-xs font-light text-ivory/85 tracking-widest uppercase">
                Desa yang Maju & Sejahtera
              </span>
            </div>
          </button>

          {/* Desktop Links (Optimized for 1440px layout) */}
          <div id="navbar-desktop-menu" className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => {
                    setActiveTab(link.id);
                    // If not on beranda, scroll up nicely
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`px-5 py-2.5 rounded-full font-medium text-[15px] transition-all duration-300 pointer-events-auto ${
                    isActive
                      ? "bg-ivory text-gov-green shadow-md scale-102 font-bold"
                      : "text-ivory/85 hover:text-ivory hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Mobile Hamburg Trigger */}
          <button
            id="navbar-mobile-trigger"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-ivory bg-white/10 hover:bg-white/20 transition-all"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div id="navbar-mobile-drawer" className="lg:hidden w-full bg-gov-green border-t border-white/5 shadow-2xl absolute top-[100%] left-0 z-50">
          <div className="px-4 py-5 space-y-2">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-mobile-link-${link.id}`}
                  onClick={() => {
                    setActiveTab(link.id);
                    setIsMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`w-full text-left px-5 py-3 rounded-xl font-medium text-base transition-all ${
                    isActive
                      ? "bg-ivory text-gov-green font-bold text-lg"
                      : "text-ivory/80 hover:text-ivory hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
