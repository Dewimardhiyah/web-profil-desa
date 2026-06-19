import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, User, Clock, Share2, CornerDownRight } from "lucide-react";
import { BannerItem, NewsItem } from "../types";

interface DetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: BannerItem | NewsItem | null;
}

export default function DetailModal({ isOpen, onClose, item }: DetailModalProps) {
  if (!item) return null;

  // Type assertion or checks
  const category = item.category;
  const title = item.title;
  const description = item.description;
  const date = item.date;
  const imageUrl = item.imageUrl;
  
  // Custom properties for banner/news item details
  const author = ("author" in item && item.author) ? item.author : "Pemerintah Desa";
  const readTime = ("readTime" in item && item.readTime) ? item.readTime : "4 Menit Baca";
  const fullContent = ("fullContent" in item && item.fullContent) 
    ? item.fullContent 
    : "Konten lengkap sedang diperbarui oleh admin desa...";

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="detail-modal-container" className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            id="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            id="modal-content-card"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 180 }}
            className="relative w-full max-w-4xl bg-ivory rounded-2xl overflow-hidden shadow-2xl border border-gov-green/10 z-10 max-h-[90vh] flex flex-col"
          >
            {/* Upper Action/Close bar */}
            <div id="modal-header-actions" className="absolute top-4 right-4 z-20 flex gap-2">
              <button
                id="modal-share-btn"
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert("Tautan artikel berhasil disalin ke papan klip!");
                }}
                className="p-2.5 rounded-full bg-black/50 hover:bg-black/75 text-ivory backdrop-blur-md transition-all duration-200"
                title="Salin Tautan"
              >
                <Share2 className="w-5 h-5" />
              </button>
              <button
                id="modal-close-btn"
                onClick={onClose}
                className="p-2.5 rounded-full bg-black/50 hover:bg-black/75 text-ivory backdrop-blur-md transition-all duration-200"
                title="Tutup Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Container */}
            <div id="modal-scroll-area" className="overflow-y-auto w-full flex-1">
              {/* Image banner with dark overlay */}
              <div id="modal-image-wrapper" className="relative h-[240px] md:h-[400px] w-full overflow-hidden">
                <img
                  id="modal-banner-image"
                  src={imageUrl}
                  alt={title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div id="modal-image-gradient" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                
                {/* Meta details anchored inside image bottom */}
                <div id="modal-overlay-meta" className="absolute bottom-6 left-6 right-6 text-ivory">
                  <span id="modal-category-badge" className="inline-block px-3 py-1 font-mono text-xs tracking-wider rounded-md bg-gov-green uppercase text-ivory mb-2 shadow-sm font-semibold">
                    {category}
                  </span>
                  <h2 id="modal-item-title" className="font-serif text-2xl md:text-4.5xl font-bold leading-tight drop-shadow-md text-ivory">
                    {title}
                  </h2>
                </div>
              </div>

              {/* Informational Profile Body */}
              <div id="modal-body-wrapper" className="p-6 md:p-10 space-y-8 bg-ivory">
                {/* Release Info Line / Informasi Rilis */}
                <div id="modal-publish-info" className="flex flex-wrap items-center gap-6 py-4 border-y border-gov-green/10 text-txt-dark/70 text-sm font-medium">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gov-green" />
                    <span>Diterbitkan: <strong className="text-txt-dark font-semibold">{date}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-gov-green" />
                    <span>Penulis: <strong className="text-txt-dark font-semibold">{author}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gov-green" />
                    <span>Estimasi: <strong className="text-txt-dark font-semibold">{readTime}</strong></span>
                  </div>
                </div>

                {/* Subtitle/Short Description */}
                <div id="modal-description-callout" className="flex gap-4 p-5 rounded-xl bg-gov-green-light border-l-4 border-gov-green">
                  <CornerDownRight className="w-5 h-5 text-gov-green shrink-0 mt-0.5" />
                  <p className="text-base text-txt-dark/90 leading-relaxed font-medium italic">
                    {description}
                  </p>
                </div>

                {/* Detailed Article Contents */}
                <div id="modal-rich-text" className="text-txt-dark/85 text-base md:text-lg leading-relaxed whitespace-pre-wrap space-y-4 font-sans matches-tailwind-style">
                  {fullContent.split("\n\n").map((paragraph, index) => (
                    <p key={index} className="indent-0 md:indent-4">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Closing Tag */}
                <div id="modal-disclaimer" className="pt-8 border-t border-gov-green/10 flex items-center justify-between text-xs font-mono text-txt-dark/60">
                  <span>SISTEM INFORMASI DESA SIDOMULYO</span>
                  <span>© 2026 ALL RIGHTS RESERVED</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
