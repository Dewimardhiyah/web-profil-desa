import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Calendar, 
  User, 
  ArrowRight, 
  ArrowLeft, 
  ArrowUpRight, 
  Search, 
  Eye, 
  SlidersHorizontal, 
  X, 
  Clock, 
  CheckCircle2, 
  Sparkles,
  TrendingUp,
  Bookmark,
  CalendarCheck
} from "lucide-react";
import { NEWS_ITEMS } from "../data";
import { NewsItem } from "../types";

interface NewsSectionProps {
  onSelectNews?: (news: NewsItem) => void;
  selectedNews?: NewsItem | null;
  setSelectedNews?: (news: NewsItem | null) => void;
}

const CATEGORIES = ["Semua", "Pertanian", "Pemerintahan", "UMKM", "Infrastruktur", "Kesehatan", "Lingkungan"];

export default function NewsSection({ 
  onSelectNews, 
  selectedNews: propSelectedNews, 
  setSelectedNews: propSetSelectedNews 
}: NewsSectionProps) {
  
  // Multi-route fallback state (works if parent doesn't control state)
  const [localSelectedNews, setLocalSelectedNews] = useState<NewsItem | null>(null);
  const selectedNews = propSelectedNews !== undefined ? propSelectedNews : localSelectedNews;
  
  const setSelectedNews = (news: NewsItem | null) => {
    if (propSetSelectedNews) {
      propSetSelectedNews(news);
    } else {
      setLocalSelectedNews(news);
    }
    if (onSelectNews && news) {
      onSelectNews(news);
    }
  };

  // Search & Filter state variables
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [sortBy, setSortBy] = useState<"terbaru" | "populer">("terbaru");
  const [timeFilter, setTimeFilter] = useState<"semua" | "bulan" | "tahun">("semua");

  // Filter & Search computation engine
  const filteredNews = useMemo(() => {
    return NEWS_ITEMS.filter((item) => {
      // 1. Category Filter
      if (activeCategory !== "Semua" && item.category !== activeCategory) {
        return false;
      }
      
      // 2. Search Query Filter
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        const matchTitle = item.title.toLowerCase().includes(q);
        const matchDesc = item.description.toLowerCase().includes(q);
        const matchContent = item.fullContent.toLowerCase().includes(q);
        const matchAuthor = item.author.toLowerCase().includes(q);
        if (!matchTitle && !matchDesc && !matchContent && !matchAuthor) {
          return false;
        }
      }

      // 3. Time Filter
      if (timeFilter === "bulan") {
        // items in Juni 2025
        return item.date.includes("Juni") || item.date.includes("Jun");
      } else if (timeFilter === "tahun") {
        // items in 2025
        return item.date.includes("2025");
      }

      return true;
    }).sort((a, b) => {
      // 4. Sort Filter
      if (sortBy === "populer") {
        return (b.views || 0) - (a.views || 0);
      }
      // Default is newest first (our dataset is chronologically ordered)
      // news-1 represents terbaru, let's sort by id suffix
      return b.id.localeCompare(a.id);
    });
  }, [activeCategory, searchQuery, sortBy, timeFilter]);

  // Featured / Sorotan Utama is the highest interaction item matching current filter
  const featuredNews = useMemo(() => {
    if (filteredNews.length === 0) return null;
    // Always pinned "news-1" which is "Panen Raya Padi Gogo 2025" under default state,
    // or return the first element in filtered news.
    return filteredNews.find(item => item.id === "news-1") || filteredNews[0];
  }, [filteredNews]);

  // Rest of news (filtered list excluding the featured highlight banner to prevent repeat display)
  const feedNews = useMemo(() => {
    if (!featuredNews) return filteredNews;
    // Only exclude featured article if no search query is active, to keep search results comprehensive
    if (searchQuery.trim() !== "" || activeCategory !== "Semua") {
      return filteredNews;
    }
    return filteredNews.filter(item => item.id !== featuredNews.id);
  }, [filteredNews, featuredNews, searchQuery, activeCategory]);

  const getCategoryBadgeStyle = (category: string) => {
    switch (category) {
      case "Pertanian":
        return "bg-emerald-600 text-ivory";
      case "Pemerintahan":
        return "bg-gov-green text-ivory";
      case "UMKM":
        return "bg-amber-600 text-ivory";
      case "Infrastruktur":
        return "bg-blue-600 text-ivory";
      case "Kesehatan":
        return "bg-rose-600 text-ivory";
      case "Lingkungan":
        return "bg-teal-700 text-ivory";
      default:
        return "bg-gray-600 text-ivory";
    }
  };

  // --------------------------------------------------------
  // VIEW: news detail view (Standalone page)
  // --------------------------------------------------------
  if (selectedNews) {
    return (
      <div id="news-details-viewport" className="bg-white min-h-[85vh] animate-fade-in text-left">
        {/* Banner header showing breadcrumb path inside deep forest green */}
        <div className="bg-gov-green text-ivory py-10 md:py-14 px-4 md:px-8 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 mix-blend-overlay pointer-events-none" style={{ backgroundImage: "radial-gradient(#FFF 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
          <div className="max-w-[1440px] mx-auto space-y-3 relative z-10">
            <div className="flex items-center gap-2 text-xs md:text-sm text-ivory/70 font-mono">
              <span className="cursor-pointer hover:underline hover:text-ivory" onClick={() => setSelectedNews(null)}>Beranda</span>
              <span>/</span>
              <span className="cursor-pointer hover:underline hover:text-ivory" onClick={() => setSelectedNews(null)}>Berita Desa</span>
              <span>/</span>
              <span className="text-amber-400 font-semibold">{selectedNews.category}</span>
            </div>
            <h1 className="font-serif text-2xl md:text-4xl lg:text-4.5xl font-bold tracking-tight leading-tight max-w-4xl text-white">
              {selectedNews.title}
            </h1>
          </div>
        </div>

        <div className="max-w-[1000px] mx-auto px-4 md:px-8 py-10 md:py-16">
          {/* Large, secure Back navigation ribbon */}
          <button
            onClick={() => setSelectedNews(null)}
            className="inline-flex items-center gap-2 text-gov-green hover:text-emerald-700 font-semibold text-sm mb-8 transition-colors group"
          >
            <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
            <span>Kembali ke Kabar & Berita Desa</span>
          </button>

          <div className="space-y-8">
            {/* 1. Gambar Berita - Beautiful large responsive frame */}
            <div id="details-image-container" className="w-full h-[320px] md:h-[520px] rounded-3xl overflow-hidden shadow-lg border border-gov-green/5 relative">
              <img
                src={selectedNews.imageUrl}
                alt={selectedNews.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              <span className={`absolute top-6 left-6 px-4 py-1.5 font-mono text-[11px] font-bold tracking-wide rounded uppercase shadow-lg ${getCategoryBadgeStyle(selectedNews.category)}`}>
                {selectedNews.category}
              </span>
            </div>

            {/* 2. Informasi Rilis & Metadata row */}
            <div id="details-meta-row" className="flex flex-wrap items-center justify-between gap-4 py-5 border-y border-gov-green/10 text-xs md:text-sm text-txt-dark/70 font-mono bg-bg-alt/30 px-4 rounded-xl">
              <div className="flex flex-wrap items-center gap-4 md:gap-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-gov-green/10 flex items-center justify-center text-gov-green font-bold text-sm">
                    {selectedNews.author.charAt(0)}
                  </div>
                  <div>
                    <span className="block text-[10px] text-txt-dark/40 uppercase leading-none">Kontributor</span>
                    <span className="font-semibold text-txt-dark">{selectedNews.author}</span>
                  </div>
                </div>

                <div className="h-8 w-[1px] bg-gov-green/10 hidden md:block" />

                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gov-green" />
                  <div>
                    <span className="block text-[10px] text-txt-dark/40 uppercase leading-none">Rilis Berita</span>
                    <span className="font-semibold text-txt-dark">{selectedNews.date}</span>
                  </div>
                </div>
              </div>

              <div id="views-readout" className="flex items-center gap-1.5 text-emerald-800 text-xs font-semibold bg-emerald-100/75 px-3 py-1.5 rounded-full">
                <Eye className="w-4 h-4" />
                <span>{selectedNews.views || 180} Kali Dibaca</span>
              </div>
            </div>

            {/* 3. Deskripsi Berita & Full content reading section */}
            <article className="prose prose-emerald max-w-none text-txt-dark/85 leading-relaxed text-base md:text-lg font-sans space-y-6 pt-2">
              {selectedNews.fullContent.split("\n\n").map((para, i) => (
                <p key={i} className="font-light">
                  {para}
                </p>
              ))}
            </article>

            {/* 4. Official Seal Banner */}
            <div id="details-doc-seal" className="p-6 md:p-8 rounded-2xl bg-bg-alt border border-gov-green/5 text-sm md:text-base text-txt-dark/70 mt-12 space-y-4">
              <p className="font-light italic text-xs md:text-sm leading-relaxed">
                "Seluruh naskah rilis pers, berita pembangunan, serta pengumuman di portal resmi Pemerintah Desa Sidomulyo OKU Timur dikelola secara independen demi keterbukaan informasi publik yang transparan dan tepercaya."
              </p>
              <div className="flex items-center gap-2 text-xs font-mono text-gov-green font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>ARSIP PUBLIKASI RESMI DESA SIDOMULYO 2026</span>
              </div>
            </div>

            {/* Related Articles - Artikel Terkait section */}
            <div id="details-related-news" className="pt-16 border-t border-gov-green/10 space-y-6">
              <div className="text-left space-y-1">
                <h3 className="font-serif text-2xl font-bold text-gov-green">
                  Publikasi Desa Terkait Lainnya
                </h3>
                <p className="text-xs text-txt-dark/60 font-sans">Mungkinkah topik di bawah ini relevan bagi minat dan kesibukan Anda di desa.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {NEWS_ITEMS.filter(item => item.id !== selectedNews.id).slice(0, 3).map((item) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      setSelectedNews(item);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="bg-bg-alt/40 hover:bg-white rounded-2xl p-5 border border-gov-green/5 hover:border-gov-green/20 cursor-pointer shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
                  >
                    <div className="space-y-3 text-left">
                      <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded font-mono ${getCategoryBadgeStyle(item.category)}`}>
                        {item.category}
                      </span>
                      <h4 className="font-serif font-bold text-sm text-txt-dark group-hover:text-gov-green transition-colors line-clamp-2 leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-xs text-txt-dark/60 line-clamp-2 font-sans font-light">
                        {item.description}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-gov-green group-hover:underline mt-4 block">
                      Baca Berita →
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------
  // VIEW: Main Archive List (Search, Pinned Header, Filter)
  // --------------------------------------------------------
  return (
    <section id="latest-news-section" className="bg-ivory pb-24 text-left">
      {/* A. Dynamic Banner Header Area */}
      <div id="news-hero-banner" className="bg-gov-green text-ivory pt-12 pb-24 px-4 md:px-8 relative overflow-hidden text-center md:text-left">
        <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none bg-[radial-gradient(#FFF_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="max-w-[1440px] mx-auto space-y-4 relative z-10">
          <div className="flex items-center justify-center md:justify-start gap-2 text-xs md:text-sm text-ivory/70 font-mono">
            <span className="cursor-pointer hover:underline" onClick={() => setSelectedNews(null)}>Beranda</span>
            <span>&gt;</span>
            <span className="text-amber-400 font-semibold">Berita Desa</span>
          </div>
          <h1 id="news-main-title" className="font-serif text-3xl md:text-5xl font-extrabold tracking-tight leading-tight text-white mb-2">
            Berita & Informasi Desa
          </h1>
          <p id="news-subtitle" className="text-sm md:text-base text-ivory/80 max-w-2xl font-light">
            Informasi terkini seputar kegiatan, pembangunan, dan pengumuman Desa Sidomulyo
          </p>
        </div>
      </div>

      {/* B. Overlapping Integrated Search, Filter and Advanced Control Card (Figma Screen 5) */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 mt-[-36px]">
        <div className="bg-white rounded-2xl md:rounded-3xl p-4 md:p-6 shadow-md border border-gov-green/5 space-y-5">
          {/* Main search and advanced toggle row */}
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-txt-dark/45" />
              <input
                type="text"
                placeholder="Cari berita, pengumuman, kegiatan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 md:py-3.5 bg-bg-alt/40 border border-txt-dark/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-gov-green focus:border-gov-green text-sm text-txt-dark tracking-wide placeholder:text-txt-dark/40"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-0.5 rounded-full bg-txt-dark/10 text-txt-dark hover:bg-txt-dark/20"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className={`flex items-center justify-center gap-2 px-5 py-3 md:py-3.5 border rounded-xl font-semibold text-sm transition-all shrink-0 ${
                showAdvanced || sortBy !== "terbaru" || timeFilter !== "semua"
                  ? "bg-gov-green-light border-gov-green text-gov-green shadow-xs"
                  : "bg-white border-txt-dark/15 text-txt-dark/80 hover:bg-bg-alt"
              }`}
            >
              <SlidersHorizontal className="w-4 h-4 text-gov-green" />
              <span>Pencarian Lanjutan</span>
            </button>
          </div>

          {/* Collapsible Advanced Filters panel */}
          <AnimatePresence>
            {showAdvanced && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden border-t border-gov-green/10 pt-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-left">
                  {/* Sorting Order */}
                  <div className="space-y-3">
                    <span className="block font-mono text-xs font-bold text-gov-green uppercase tracking-wider">Urutkan Publikasi</span>
                    <div className="flex gap-2">
                      {[
                        { id: "terbaru", label: "Aktualitas (Terbaru)" },
                        { id: "populer", label: "Terpopuler (Sering Dibaca)" }
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => setSortBy(opt.id as any)}
                          className={`flex-1 px-4 py-2.5 rounded-lg text-xs font-medium border text-center transition-all ${
                            sortBy === opt.id
                              ? "bg-gov-green text-ivory border-gov-green shadow-xs"
                              : "bg-bg-alt/45 border-txt-dark/10 text-txt-dark/70 hover:bg-bg-alt"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Filter by Specific Period */}
                  <div className="space-y-3">
                    <span className="block font-mono text-xs font-bold text-gov-green uppercase tracking-wider">Batasan Waktu Rilis</span>
                    <div className="flex gap-2">
                      {[
                        { id: "semua", label: "Semua Waktu" },
                        { id: "bulan", label: "Bulan Ini" },
                        { id: "tahun", label: "Tahun Ini" }
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => setTimeFilter(opt.id as any)}
                          className={`flex-1 px-3 py-2.5 rounded-lg text-xs font-medium border text-center transition-all ${
                            timeFilter === opt.id
                              ? "bg-gov-green text-ivory border-gov-green shadow-xs"
                              : "bg-bg-alt/45 border-txt-dark/10 text-txt-dark/70 hover:bg-bg-alt"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* C. Kategori Berita - Filter pills scroll row (Figma Screen 5) */}
          <div className="border-t border-gov-green/5 pt-4 flex items-center gap-3">
            <span className="hidden lg:flex items-center text-xs font-mono font-bold text-gov-green tracking-wide shrink-0">
              Kategori:
            </span>
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1 w-full -mx-4 px-4 md:mx-0 md:px-0">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-xs font-medium rounded-full border transition-all duration-300 shrink-0 ${
                    activeCategory === cat
                      ? "bg-gov-green text-ivory border-gov-green shadow-sm"
                      : "bg-bg-alt/70 text-txt-dark/70 border-txt-dark/5 hover:bg-gov-green-light hover:text-gov-green"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* D. SOROTAN UTAMA (Featured Main News) - Pinned header (Figma Screen 5) */}
      <AnimatePresence mode="popLayout">
        {featuredNews && searchQuery.trim() === "" && (
          <motion.div
            key="featured-highlight"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="max-w-[1440px] mx-auto px-4 md:px-8 mt-12 text-left"
          >
            <span className="block font-mono text-xs font-black text-gov-green tracking-widest uppercase mb-4">
              SOROTAN UTAMA
            </span>

            <div 
              onClick={() => setSelectedNews(featuredNews)}
              className="bg-white rounded-3xl overflow-hidden border border-gov-green/5 shadow-md hover:shadow-xl hover:border-gov-green/20 cursor-pointer transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-0 group"
            >
              {/* Left hand Image block */}
              <div className="lg:col-span-7 h-[240px] sm:h-[350px] lg:h-[420px] relative overflow-hidden">
                <img
                  src={featuredNews.imageUrl}
                  alt={featuredNews.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/0" />
                <span className={`absolute top-6 left-6 px-4 py-1.5 font-mono text-[10px] font-bold tracking-wider rounded uppercase shadow-md ${getCategoryBadgeStyle(featuredNews.category)}`}>
                  {featuredNews.category}
                </span>
              </div>

              {/* Right hand description layout */}
              <div className="lg:col-span-5 p-6 md:p-10 flex flex-col justify-between items-start space-y-4">
                <div className="space-y-4">
                  {/* Meta text row */}
                  <div className="flex items-center gap-4 text-xs font-mono text-txt-dark/50">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-gov-green" />
                      <span>{featuredNews.date}</span>
                    </div>
                    <span className="text-gov-green">•</span>
                    <div className="flex items-center gap-1.5 bg-emerald-100/60 text-gov-green font-bold px-2.5 py-0.5 rounded-full text-[10px]">
                      <Eye className="w-3 h-3" />
                      <span>{featuredNews.views} dibaca</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-txt-dark group-hover:text-gov-green transition-colors leading-tight">
                    {featuredNews.title}
                  </h3>

                  {/* Description snippet */}
                  <p className="text-txt-dark/75 text-sm md:text-base font-sans font-light leading-relaxed">
                    {featuredNews.description}
                  </p>
                </div>

                {/* Read Button */}
                <span className="flex items-center gap-1.5 text-xs font-bold text-gov-green uppercase tracking-widest pt-4 group-hover:underline">
                  <span>BACA SELENGKAPNYA</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* E. LIST SEMUA BERITA - Feed grid (Figma Screen 6) */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 mt-16 text-left space-y-6">
        <div className="border-b border-gov-green/10 pb-4 flex justify-between items-end">
          <h3 className="font-serif text-base md:text-lg font-bold text-gov-green uppercase tracking-wider font-mono">
            {searchQuery.trim() !== "" || activeCategory !== "Semua"
              ? `HASIL PENCARIAN (${filteredNews.length})`
              : `SEMUA BERITA (${NEWS_ITEMS.length})`}
          </h3>
          <span className="text-xs text-txt-dark/50 font-mono">Desa Sidomulyo Transparan</span>
        </div>

        {/* 3-Column responsive list layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {feedNews.map((news, index) => (
            <motion.article
              key={news.id}
              layoutId={`news-feed-card-${news.id}`}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.3) }}
              onClick={() => {
                setSelectedNews(news);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-gov-green/20 transition-all duration-300 border border-gov-green/5 cursor-pointer group"
            >
              {/* Cover image area with tag badge */}
              <div className="relative h-[210px] overflow-hidden shrink-0">
                <img
                  src={news.imageUrl}
                  alt={news.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-104"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/0" />
                <span className={`absolute top-4 left-4 px-3 py-1 font-mono text-[10px] font-bold tracking-wider rounded uppercase shadow-sm ${getCategoryBadgeStyle(news.category)}`}>
                  {news.category}
                </span>
              </div>

              {/* News Text context block */}
              <div className="p-6 flex-1 flex flex-col justify-between text-left space-y-4">
                <div className="space-y-3">
                  {/* Meta row */}
                  <div className="flex items-center justify-between text-[11px] font-mono text-txt-dark/50">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-gov-green" />
                      <span>{news.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5 text-gov-green" />
                      <span>{news.views || 110}</span>
                    </div>
                  </div>

                  {/* Article Title */}
                  <h4 className="font-serif text-base md:text-lg font-bold text-txt-dark group-hover:text-gov-green transition-colors leading-snug line-clamp-2">
                    {news.title}
                  </h4>

                  {/* Summary context snippet */}
                  <p className="text-txt-dark/70 text-xs font-sans font-light leading-relaxed line-clamp-3">
                    {news.description}
                  </p>
                </div>

                {/* Bottom interactive action triggers */}
                <div className="pt-4 border-t border-gov-green/5 flex items-center justify-between text-gov-green font-bold text-[10px] uppercase tracking-wider group-hover:text-gov-green-hover">
                  <span>Selengkapnya</span>
                  <div className="p-1 rounded-full bg-gov-green-light group-hover:bg-gov-green group-hover:text-ivory transition-all duration-200">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </motion.article>
          ))}

          {filteredNews.length === 0 && (
            <div className="col-span-full py-20 text-center bg-white rounded-2xl border border-gov-green/5 p-6 space-y-3">
              <span className="block text-3xl">📂</span>
              <p className="font-serif text-lg font-bold text-txt-dark">Publikasi Tidak Ditemukan</p>
              <p className="text-xs text-txt-dark/60 max-w-sm mx-auto leading-relaxed">
                Kata kunci atau penyaringan lanjutan yang Anda masukkan tidak menemui hasil data rukun kependudukan berita desa kami. Sila cari dengan kata kunci alternatif.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("Semua");
                  setSortBy("terbaru");
                  setTimeFilter("semua");
                }}
                className="mt-2 text-xs font-bold text-gov-green underline uppercase tracking-wider hover:text-emerald-800"
              >
                Reset Semua Filter & Pencarian
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
