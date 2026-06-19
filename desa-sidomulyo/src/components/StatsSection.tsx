import React, { useState } from "react";
import { Users, Home, MapPin, Sprout, Info, ChevronRight, X } from "lucide-react";
import { STAT_ITEMS } from "../data";
import { StatItem } from "../types";
import { motion, AnimatePresence } from "motion/react";

export default function StatsSection() {
  const [selectedStat, setSelectedStat] = useState<StatItem | null>(null);

  // Return matching lucide icon dynamically
  const renderIcon = (iconName: string) => {
    const iconProps = { className: "w-6 h-6 text-ivory group-hover:scale-110 transition-transform duration-300" };
    switch (iconName) {
      case "Users":
        return <Users {...iconProps} />;
      case "Home":
        return <Home {...iconProps} />;
      case "MapPin":
        return <MapPin {...iconProps} />;
      case "Sprout":
        return <Sprout {...iconProps} />;
      default:
        return <Info {...iconProps} />;
    }
  };

  return (
    <div id="monografi-stats-wrapper" className="relative z-30 max-w-[1440px] mx-auto px-4 sm:px-8 mt-[-40px] md:mt-[-50px]">
      {/* 4-Column ribbon of important indicators */}
      <div
        id="stats-ribbon"
        className="w-full bg-[#00533D] rounded-2xl shadow-xl py-6 px-4 md:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-4 lg:divide-x lg:divide-white/10"
      >
        {STAT_ITEMS.map((item, index) => (
          <div
            key={index}
            id={`stat-card-${index}`}
            onClick={() => setSelectedStat(item)}
            className="flex items-center gap-4 px-4 py-3 cursor-pointer group rounded-xl hover:bg-white/5 transition-all duration-300"
          >
            {/* Round Symbol Icon */}
            <div className="w-12 h-12 rounded-xl bg-white/10 group-hover:bg-gov-green flex items-center justify-center shrink-0 shadow-sm transition-colors duration-300">
              {renderIcon(item.icon)}
            </div>

            {/* Readout label, unit, and value */}
            <div className="flex flex-col text-left">
              <span className="text-white/70 text-xs font-mono font-medium tracking-wide uppercase">
                {item.label}
              </span>
              <div className="flex items-baseline gap-1.5 pt-0.5">
                <span className="text-2xl md:text-3xl font-serif font-bold text-ivory tracking-tight">
                  {item.value}
                </span>
                <span className="text-ivory/80 text-xs md:text-sm font-sans font-medium">
                  {item.unit}
                </span>
                <Info className="w-3.5 h-3.5 text-ivory/30 group-hover:text-ivory/80 ml-1.5 transition-colors self-center" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pop up detailing monografi stats */}
      <AnimatePresence>
        {selectedStat && (
          <div id="stat-info-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedStat(null)}
              className="absolute inset-0 bg-black/55 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              className="relative w-full max-w-md bg-ivory rounded-2xl p-6 shadow-2xl border border-gov-green/15 text-left z-10"
            >
              <button
                onClick={() => setSelectedStat(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-gray-100 text-txt-dark/60 transition-colors"
                title="Tutup Detil"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-gov-green rounded-xl text-ivory">
                  {selectedStat.icon === "Users" && <Users className="w-5 h-5" />}
                  {selectedStat.icon === "Home" && <Home className="w-5 h-5" />}
                  {selectedStat.icon === "MapPin" && <MapPin className="w-5 h-5" />}
                  {selectedStat.icon === "Sprout" && <Sprout className="w-5 h-5" />}
                </div>
                <div>
                  <span className="text-xs font-semibold text-gov-green tracking-wider uppercase font-mono">Monografi Desa</span>
                  <h4 className="text-xl font-serif font-bold text-txt-dark">{selectedStat.label}</h4>
                </div>
              </div>

              <div className="bg-bg-alt rounded-xl p-4 mb-4 text-center">
                <span className="text-4xl font-serif font-bold text-gov-green pr-1.5">{selectedStat.value}</span>
                <span className="text-sm font-semibold text-txt-dark/70">{selectedStat.unit}</span>
              </div>

              <p className="text-txt-dark/80 text-sm leading-relaxed mb-6 font-sans">
                {selectedStat.description}
              </p>

              <button
                onClick={() => setSelectedStat(null)}
                className="w-full py-2.5 bg-gov-green hover:bg-gov-green-hover text-ivory text-sm font-semibold rounded-lg shadow transition-all duration-200"
              >
                Selesai & Tutup
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
