import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HeroSlider from "./components/HeroSlider";
import StatsSection from "./components/StatsSection";
import NewsSection from "./components/NewsSection";
import Marketplace from "./components/Marketplace";
import AboutSection from "./components/AboutSection";
import MonografiSection from "./components/MonografiSection";
import Footer from "./components/Footer";
import DetailModal from "./components/DetailModal";
import { BannerItem, NewsItem } from "./types";
import { Award, Landmark, Shield, CheckCircle2, ChevronRight, HelpCircle } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, PieChart as RePieChart, Pie, Cell } from "recharts";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("beranda");
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [selectedItem, setSelectedItem] = useState<BannerItem | NewsItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Scroll to top of viewport on page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTab]);

  // Reset selected news details when user manually toggles the navigation tabs
  useEffect(() => {
    setSelectedNews(null);
  }, [activeTab]);

  const handleOpenDetailModal = (item: BannerItem | NewsItem) => {
    if (item.id.startsWith("news-") || "views" in item) {
      setSelectedNews(item as NewsItem);
      setActiveTab("berita");
    } else {
      setSelectedItem(item);
      setIsModalOpen(true);
    }
  };

  const handleCloseDetailModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
  };

  return (
    <div id="app-root-layout" className="min-h-screen flex flex-col bg-ivory text-txt-dark font-sans selection:bg-gov-green selection:text-ivory">
      
      {/* 1. Navbar & Top Info Drawer */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* 2. Main Dynamic Container (1 Page per selected feature) */}
      <main className="flex-1">
        {/* BERANDA TAB (HOME PAGE) */}
        {activeTab === "beranda" && (
          <div className="animate-fade-in space-y-0">
            {/* Hero Carousel */}
            <HeroSlider onSelectItem={handleOpenDetailModal} />

            {/* Quick Metrics Overlay */}
            <StatsSection />

            {/* Sambutan Kepala Desa */}
            <section id="sambutan-kepala-desa" className="py-16 md:py-24 max-w-[1440px] mx-auto px-4 md:px-8 text-left">
              <div className="bg-white rounded-3xl p-8 md:p-12 shadow-md border border-gov-green/5 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
                
                {/* Portrait frame */}
                <div className="lg:col-span-4 justify-self-center lg:justify-self-start relative">
                  <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-gov-green/20 to-transparent rounded-2xl z-0" />
                  <div className="w-56 h-72 md:w-64 md:h-80 rounded-2xl overflow-hidden border-4 border-gov-green shadow-xl relative z-10">
                    <img
                      src="https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&q=80&w=600"
                      alt="Bapak Ahmad Fauzi, S.Sos"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  {/* Stamp decoration */}
                  <div className="absolute -top-4 -right-4 bg-amber-500 text-ivory text-[10px] font-bold font-mono px-3 py-1.5 rounded-full shadow-lg rotate-12 uppercase z-20">
                    Kades Sidomulyo
                  </div>
                </div>

                {/* Letter description */}
                <div className="lg:col-span-8 space-y-6">
                  <span className="text-xs font-mono font-bold text-gov-green tracking-widest uppercase block">
                    KATA SAMBUTAN RESMI
                  </span>
                  <div className="space-y-2">
                    <h3 className="font-serif text-3xl font-bold text-txt-dark">
                      Selamat Datang di Desa Sidomulyo
                    </h3>
                    <p className="text-sm text-txt-dark/60 font-medium">
                      — Kepala Desa Sidomulyo, <strong>Bapak Ahmad Fauzi, S.Sos</strong>
                    </p>
                  </div>

                  <div className="text-txt-dark/85 text-base md:text-lg leading-relaxed font-sans space-y-4">
                    <p>
                      "Assalamu'alaikum Warahmatullahi Wabarakatuh, Salam Sejahtera bagi kita semua, Shanti Shanti Shanti Om."
                    </p>
                    <p className="font-light">
                      Sebagai Kepala Desa, saya menyambut hangat kehadiran Anda di website profil resmi kami. Portal ini dibangun sebagai wujud transparansi, akuntabilitas, serta inovasi pelayanan digital demi memudahkan akses data dan potensi ekonomi bagi seluruh warga masyarakat Desa Sidomulyo dan publik luas.
                    </p>
                    <p className="font-light">
                      Desa kami kaya akan tradisi budaya agung Nusantara, kelimpahan alam pertanian dengan irigasi teknis yang subur, serta industri kreatif kerajinan membatik tulis dan anyaman bambu. Melalui sinergi teknologi, mari kita bersama-sama mewujudkan Desa Sidomulyo yang mandiri, sejahtera, dan dihormati.
                    </p>
                  </div>

                  {/* Signature badge */}
                  <div className="pt-4 flex items-center gap-6 border-t border-gov-green/10">
                    <div>
                      <span className="block text-xs text-txt-dark/50">Tanda Tangan Elektronik:</span>
                      <span className="font-mono text-xs font-bold text-emerald-700 tracking-wider">TTE-VERIFIED-SIDOMULYO-2026</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-emerald-800 text-xs font-semibold bg-emerald-100 rounded-full px-3 py-1 scale-95 uppercase">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                      <span>Dokumen Resmi Cap Kelurahan</span>
                    </div>
                  </div>
                </div>

              </div>
            </section>

            {/* Quick Portal Directories Teaser Cards */}
            <section className="py-16 bg-bg-alt border-y border-gov-green/5 text-left">
              <div className="max-w-[1440px] mx-auto px-4 md:px-8">
                <div className="text-center max-w-xl mx-auto space-y-3 mb-10">
                  <span className="text-xs font-mono font-bold text-gov-green tracking-widest uppercase">LAYANAN MANDIRI</span>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold">Akses Penjelajahan Cepat</h3>
                  <p className="text-sm text-txt-dark/70">Pilih modul menu di bawah untuk berpindah ke halaman informasi yang Anda butuhkan secara langsung.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {[
                    { id: "berita", title: "Kabar Desa Terkini", num: "01", desc: "Berita aktual peresmian fasilitas kelompok tani, pengumuman gotong-royong, serta pelatihan warga.", linkText: "Baca Kabar Desa" },
                    { id: "monografi", title: "Peta Monografi & Grafik", num: "02", desc: "Kumpulan data demografi riil penduduk, angka rukun keluarga, dan bagan mata pencaharian utama.", linkText: "Buka Data Statistik" },
                    { id: "tentang", title: "Sejarah & Aparat Desa", num: "03", desc: "Kenali silsilah berdirinya Desa Sidomulyo serta susunan aparatur pengurus kelurahan.", linkText: "Mengenal Sejarah" },
                    { id: "lapak", title: "Lapak Kreatif UMKM", num: "04", desc: "Galeri produk kain batik tulis Sidomulyo Indah alami, beras organik premium, dan tas bambu anyam.", linkText: "Belanja Produk Lokal" },
                  ].map((portal, index) => (
                    <div
                      key={portal.id}
                      onClick={() => setActiveTab(portal.id)}
                      className="bg-white rounded-2xl p-6 border border-gov-green/5 shadow-sm hover:shadow-md hover:border-gov-green/30 cursor-pointer transition-all duration-300 flex flex-col justify-between group"
                    >
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-2xl font-serif font-black text-gov-green/25 font-mono">{portal.num}</span>
                          <span className="w-2 h-2 rounded-full bg-gov-green group-hover:scale-150 transition-transform" />
                        </div>
                        <h4 className="font-serif font-bold text-lg text-txt-dark group-hover:text-gov-green transition-colors">{portal.title}</h4>
                        <p className="text-xs text-txt-dark/75 leading-relaxed font-sans">{portal.desc}</p>
                      </div>
                      <span className="text-xs font-bold text-gov-green uppercase tracking-wider block mt-6 group-hover:underline">
                        {portal.linkText} →
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* BERITA DESA STANDALONE PAGE */}
        {activeTab === "berita" && (
          <div className="animate-fade-in bg-white min-h-[60vh]">
            <NewsSection 
              selectedNews={selectedNews} 
              setSelectedNews={setSelectedNews} 
            />
          </div>
        )}

        {/* MONOGRAFI STANDALONE PAGE */}
        {activeTab === "monografi" && (
          <div className="animate-fade-in">
            <MonografiSection />
          </div>
        )}

        {/* TENTANG DESA STANDALONE PAGE */}
        {activeTab === "tentang" && (
          <div className="animate-fade-in bg-white min-h-[60vh]">
            <AboutSection />
          </div>
        )}

        {/* LAPAK KAMPUNG MARKETPLACE STANDALONE PAGE */}
        {activeTab === "lapak" && (
          <div className="animate-fade-in bg-white min-h-[60vh]">
            <Marketplace />
          </div>
        )}
      </main>

      {/* 3. Interactive Government Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* 4. Popup Reader Modal */}
      <DetailModal
        isOpen={isModalOpen}
        onClose={handleCloseDetailModal}
        item={selectedItem}
      />

    </div>
  );
}
