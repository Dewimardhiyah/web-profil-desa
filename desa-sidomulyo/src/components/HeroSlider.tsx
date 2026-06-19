import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Calendar, ArrowRight } from "lucide-react";
import { BANNER_ITEMS } from "../data";
import { BannerItem } from "../types";

interface HeroSliderProps {
  onSelectItem: (item: BannerItem) => void;
}

export default function HeroSlider({ onSelectItem }: HeroSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  // Auto play every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 7000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? BANNER_ITEMS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === BANNER_ITEMS.length - 1 ? 0 : prev + 1));
  };

  const activeSlide = BANNER_ITEMS[currentIndex];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  return (
    <section id="hero-carousel-section" className="relative w-full h-[520px] md:h-[640px] bg-[#002b20] overflow-hidden">
      {/* Dynamic Slide Renderer */}
      <div id="slider-track" className="relative w-full h-full">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={activeSlide.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "tween", duration: 0.5, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Visual Banner Media */}
            <motion.img
              id={`slide-media-${activeSlide.id}`}
              key={activeSlide.imageUrl}
              src={activeSlide.imageUrl}
              alt={activeSlide.title}
              initial={{ scale: 1.1, opacity: 0.3 }}
              animate={{ scale: 1.0, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none filter brightness-95 contrast-[1.02]"
              referrerPolicy="no-referrer"
            />
            {/* Dark gradient overlay for extreme readability */}
            <div id="slide-overlay-mask" className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/35 lg:from-black/90 lg:via-black/55 lg:to-transparent" />

            {/* Captions/Content layer */}
            <div id="slide-body-container" className="absolute inset-0 max-w-[1440px] mx-auto px-6 md:px-16 flex flex-col justify-center">
              <div id="slide-caption-box" className="max-w-2xl space-y-4 md:space-y-6 text-ivory">
                
                {/* Category Pill Badge */}
                <motion.span
                  id={`slide-badge-${activeSlide.id}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="inline-block px-3.5 py-1 text-xs font-mono font-bold tracking-wider rounded bg-gov-green hover:bg-gov-green-hover transition-colors text-ivory uppercase"
                >
                  {activeSlide.category}
                </motion.span>

                {/* Main Headline (Judul Banner) */}
                <motion.h1
                  id={`slide-title-${activeSlide.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="font-serif text-3xl md:text-5.5.5xl lg:text-[56px] leading-[1.1] font-bold text-ivory tracking-tight drop-shadow-md"
                >
                  {activeSlide.title}
                </motion.h1>

                {/* Subtitle description (Deskripsi Banner) */}
                <motion.p
                  id={`slide-desc-${activeSlide.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-white/85 text-base md:text-lg leading-relaxed font-sans max-w-xl font-light"
                >
                  {activeSlide.description}
                </motion.p>

                {/* Release Date info & Action Call to Action button */}
                <motion.div
                  id="slide-actions-and-date"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="pt-4 flex flex-col sm:flex-row sm:items-center gap-5 md:gap-8"
                >
                  {/* Read detail button (Baca Selengkapnya) */}
                  <button
                    id={`slide-cta-trigger-${activeSlide.id}`}
                    onClick={() => onSelectItem(activeSlide)}
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-gov-green text-ivory rounded-lg font-semibold hover:bg-gov-green-hover transition-all duration-300 transform active:scale-95 shadow-lg group pointer-events-auto"
                  >
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>

                  {/* Release Date Info (Informasi Rilis) */}
                  <div id="slide-release-info-box" className="flex items-center gap-2.5 text-white/70 font-mono text-sm border-l border-white/20 pl-0 sm:pl-6 py-1">
                    <Calendar className="w-4 h-4 text-gov-green-light shrink-0" />
                    <span>Rilis: {activeSlide.date}</span>
                  </div>
                </motion.div>

              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Controllers: Cheron Left & Right */}
      <button
        id="slider-control-prev"
        onClick={handlePrev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-2.5 md:p-3 rounded-full bg-black/35 hover:bg-black/65 text-ivory border border-white/10 transition-colors z-20 pointer-events-auto group focus:outline-none"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 h-6 transition-transform duration-200 group-hover:-translate-x-0.5" />
      </button>
      <button
        id="slider-control-next"
        onClick={handleNext}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 p-2.5 md:p-3 rounded-full bg-black/35 hover:bg-black/65 text-ivory border border-white/10 transition-colors z-20 pointer-events-auto group focus:outline-none"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5 md:w-6 h-6 transition-transform duration-200 group-hover:translate-x-0.5" />
      </button>

      {/* Slide Indicators: Bottom Dots */}
      <div id="slider-indicators" className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
        {BANNER_ITEMS.map((_, index) => (
          <button
            key={index}
            id={`slide-dot-${index}`}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1);
              setCurrentIndex(index);
            }}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "bg-ivory w-8 shadow-md"
                : "bg-white/45 hover:bg-white/75"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
