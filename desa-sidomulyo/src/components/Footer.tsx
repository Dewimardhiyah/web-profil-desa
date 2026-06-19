import React, { useState } from "react";
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail, Clock, ArrowUp, Send, CheckCircle, AlertCircle } from "lucide-react";

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const [formName, setFormName] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Smooth scroll to top of viewport
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleSuggestSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formMessage.trim()) {
      setErrorMessage("Harap masukkan nama Anda dan isi rincian aspirasi dengan benar!");
      setTimeout(() => setErrorMessage(""), 6000);
      return;
    }
    
    setErrorMessage("");
    setIsSubmitted(true);
    setFormName("");
    setFormMessage("");
    
    // Auto-reset success message after 6 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 6000);
  };

  return (
    <footer id="government-official-footer" className="bg-[#002B20] text-ivory/95 relative font-sans">
      
      {/* 1. Suggestions Inbox & Complaint Box Header */}
      <div id="footer-inbox-section" className="bg-[#003B2B] py-14 border-b border-white/5 text-left shadow-lg">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Pitch label */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-[11px] font-mono font-extrabold uppercase tracking-widest text-amber-400">
              Layanan Sipil Online
            </span>
            <h3 className="font-serif text-2xl md:text-3.5xl font-extrabold text-ivory tracking-tight leading-tight">
              Kotak Saran & Aspirasi Warga
            </h3>
            <p className="text-sm text-ivory/80 max-w-md font-light leading-relaxed">
              Ada keluhan pelayanan, potensi desa, atau saran pembangunan? Sampaikan langsung secara aman dan rahasia kepada Kepala Urusan Umum Desa Sidomulyo.
            </p>
          </div>

          {/* Form container */}
          <div className="lg:col-span-7 space-y-4">
            {errorMessage && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-100 rounded-xl p-4 flex items-center gap-3 text-xs md:text-sm animate-fade-in">
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {isSubmitted ? (
              <div className="bg-white/10 rounded-2xl p-6 border border-emerald-500/20 flex items-center gap-4 text-ivory animate-fade-in shadow-inner">
                <CheckCircle className="w-9 h-9 text-emerald-400 shrink-0" />
                <div>
                  <h4 className="font-serif font-bold text-lg text-emerald-300">Aspirasi Anda Berhasil Terkirim!</h4>
                  <p className="text-sm text-ivory/80 leading-relaxed mt-0.5">
                    Terima kasih atas partisipasi aktif Anda dalam membangun kemajuan Desa Sidomulyo. Laporan Anda segera diteruskan ke bagian pelayanan umum.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSuggestSubmission} className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
                <div className="sm:col-span-4">
                  <input
                    type="text"
                    placeholder="Nama / Inisial Anda"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    required
                    className="w-full px-4 py-3.5 bg-white/5 hover:bg-white/10 focus:bg-[#002B20] border border-white/15 rounded-xl text-sm text-ivory placeholder-white/40 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all font-sans"
                  />
                </div>
                <div className="sm:col-span-6">
                  <input
                    type="text"
                    placeholder="Tulis aspirasi / pengaduan layanan di sini..."
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    required
                    className="w-full px-4 py-3.5 bg-white/5 hover:bg-white/10 focus:bg-[#002B20] border border-white/15 rounded-xl text-sm text-ivory placeholder-white/40 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all font-sans"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="w-full h-full py-3.5 bg-amber-400 text-[#002B20] hover:bg-white active:bg-amber-300 hover:text-gov-green transition-all rounded-xl font-serif font-bold text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer tracking-wider"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Kirim</span>
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>
      </div>

      {/* 2. Main Footer Directory */}
      <div id="footer-directory-grid" className="max-w-[1440px] mx-auto px-6 md:px-10 py-20 text-left">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Identity column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-ivory text-[#003B2B] flex items-center justify-center font-bold text-xl border border-gov-green-light shadow-md shrink-0">
                SM
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold text-ivory tracking-wide leading-tight">
                  Desa Sidomulyo
                </span>
                <span className="text-[10px] text-amber-400 tracking-widest uppercase font-mono font-extrabold mt-1">
                  Maju · Mandiri · Sejahtera
                </span>
              </div>
            </div>

            <p className="text-xs md:text-sm text-ivory/70 leading-relaxed font-light">
              Portal resmi informasi publik dan pengurusan administrasi digital Desa Sidomulyo, Kecamatan Belitang, Kabupaten OKU Timur, Provinsi Sumatera Selatan.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
                { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
                { icon: Youtube, href: "https://youtube.com", label: "YouTube" }
              ].map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-amber-400 hover:text-[#002B20] text-ivory transition-all shadow border border-white/5"
                    title={social.label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Directory Column 1: Menu Utama */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="font-serif text-base font-bold text-ivory border-l-2 border-amber-400 pl-3.5 tracking-wide">
              Menu Utama
            </h4>
            <ul className="space-y-3.5 text-xs md:text-sm text-ivory/70">
              {[
                { id: "beranda", label: "Beranda" },
                { id: "berita", label: "Berita Desa" },
                { id: "monografi", label: "Data Monografi" },
                { id: "tentang", label: "Tentang Desa" },
                { id: "lapak", label: "Lapak Kampung" }
              ].map((item) => (
                <li key={item.id} className="transition-transform duration-200 hover:translate-x-1">
                  <button
                    onClick={() => {
                      setActiveTab(item.id);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="hover:text-amber-300 transition-colors hover:underline text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Directory Column 2: Informasi Penting */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="font-serif text-base font-bold text-ivory border-l-2 border-amber-400 pl-3.5 tracking-wide">
              Informasi Penting
            </h4>
            <ul className="space-y-3.5 text-xs md:text-sm text-ivory/70 font-light">
              {[
                "Profil Desa",
                "Sejarah Desa",
                "Struktur Organisasi",
                "Program Desa",
                "Galeri Kegiatan",
                "Kontak Desa"
              ].map((val, idx) => (
                <li key={idx} className="transition-transform duration-200 hover:translate-x-1">
                  <button
                    onClick={() => {
                      // These correspond to the "Tentang Desa" or "Berita" view internally
                      if (val === "Sejarah Desa" || val === "Struktur Organisasi" || val === "Profil Desa") {
                        setActiveTab("tentang");
                      } else {
                        setActiveTab("berita");
                      }
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="hover:text-amber-300 transition-colors hover:underline text-left"
                  >
                    {val}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Directory Column 3: Kontak Kami */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="font-serif text-base font-bold text-ivory border-l-2 border-amber-400 pl-3.5 tracking-wide">
              Kontak Kami
            </h4>
            <ul className="space-y-4 text-xs md:text-sm text-ivory/75">
              <li className="flex gap-3 items-start">
                <MapPin className="w-4 h-4 shrink-0 text-amber-400 mt-1" />
                <span className="leading-relaxed font-light">
                  Jl. Raya Sidomulyo No. 01, Kec. Belitang, Kab. OKU Timur, Sumatera Selatan 32382
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="w-4 h-4 shrink-0 text-amber-400" />
                <span className="font-medium font-sans">(0281) 123-4567</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-4 h-4 shrink-0 text-amber-400" />
                <span className="font-semibold font-mono tracking-wide">desa@sidomulyo.go.id</span>
              </li>
              <li className="flex gap-3 items-center">
                <Clock className="w-4 h-4 shrink-0 text-amber-400" />
                <span className="text-xs font-mono">Senin - Jumat: 08.00 – 15.00 WIB</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* 3. Sub-Footer Bar with back-to-top */}
      <div id="sub-footer-copyright-bar" className="bg-[#001D15] text-xs py-8 px-6 md:px-10 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-5">
          
          {/* Copyright notice */}
          <div className="text-white/50 text-center sm:text-left font-light leading-relaxed">
            © 2026 Desa Sidomulyo. Hak Cipta Dilindungi.
            <br className="sm:hidden" />
            <span className="hidden sm:inline"> • </span>
            Dikelola secara independen oleh <strong className="text-ivory font-medium">Tim IT Desa Sidomulyo</strong>.
          </div>

          {/* Back to top anchor */}
          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#003B2B] hover:bg-amber-400 hover:text-[#002B20] text-ivory rounded-xl text-xs font-serif font-bold transition-all shadow-md border border-white/5 cursor-pointer"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="w-4 h-4" />
          </button>

        </div>
      </div>

    </footer>
  );
}
