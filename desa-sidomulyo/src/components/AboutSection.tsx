import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Landmark, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar, 
  Clock, 
  Compass, 
  Bookmark, 
  Users, 
  Send, 
  CheckCircle, 
  Info, 
  ChevronRight, 
  Heart,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Building,
  Map,
  X,
  ExternalLink,
  MessageSquare
} from "lucide-react";

// Types for structural boundaries
interface Official {
  id: string;
  name: string;
  role: string;
  category: "Kepala Desa" | "Sekretariat" | "Teknis" | "Dusun";
  photo: string;
  phone: string;
  email: string;
  bio: string;
  tenure: string;
}

const OFFICIALS_DATA: Official[] = [
  {
    id: "pejabat-1",
    name: "Ahmad Fauzi, S.Sos",
    role: "Kepala Desa",
    category: "Kepala Desa",
    photo: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=facearea&facepad=2&w=400&h=400&q=80",
    phone: "0812-3456-7890",
    email: "ahmad.fauzi@sidomulyo.desa.id",
    bio: "Pamong pengayom masyarakat yang fokus membangun transparansi tata kelola desa berbasis reformasi digital serta penguatan lumbung pangan mandiri.",
    tenure: "2021 - 2027"
  },
  {
    id: "pejabat-2",
    name: "Slamet Riyadi",
    role: "Sekretaris Desa",
    category: "Sekretariat",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=400&h=400&q=80",
    phone: "0813-4567-8901",
    email: "slamet.riyadi@sidomulyo.desa.id",
    bio: "Mengelola administrasi kesekretariatan desa, penyusunan rancangan peraturan, dan penyelarasan usulan anggaran APBDes secara akuntabel.",
    tenure: "PNS Kemendagri"
  },
  {
    id: "pejabat-3",
    name: "Sri Wahyuni, A.Md",
    role: "Kaur Keuangan",
    category: "Sekretariat",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=facearea&facepad=2&w=400&h=400&q=80",
    phone: "0814-5678-9012",
    email: "sri.wahyuni@sidomulyo.desa.id",
    bio: "Bertanggung jawab penuh atas pengusulan, pencairan, pengalokasian, dan pelaporan keuangan Anggaran Pendapatan Belanja Desa (APBDes).",
    tenure: "2022 - Sekarang"
  },
  {
    id: "pejabat-4",
    name: "Bambang Sutrisno",
    role: "Kaur Perencanaan",
    category: "Sekretariat",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=400&h=400&q=80",
    phone: "0815-6789-0123",
    email: "bambang.s@sidomulyo.desa.id",
    bio: "Merancang program kerja jangka menengah (RPJMDes) serta rencana kerja tahunan (RKPDes) bersama perwakilan lembaga musyawarah dusun.",
    tenure: "2023 - Sekarang"
  },
  {
    id: "pejabat-5",
    name: "Heru Setiawan",
    role: "Kasi Pemerintahan",
    category: "Teknis",
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=facearea&facepad=2&w=400&h=400&q=80",
    phone: "0816-7890-1234",
    email: "heru.setiawan@sidomulyo.desa.id",
    bio: "Menangani administrasi kependudukan sipil, pertanahan, ketertiban umum wilayah, dan pembinaan keamanan ronda swakarsa warga.",
    tenure: "2020 - Sekarang"
  },
  {
    id: "pejabat-6",
    name: "Dewi Lestari, S.Pd",
    role: "Kasi Kesejahteraan",
    category: "Teknis",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=facearea&facepad=2&w=400&h=400&q=80",
    phone: "0817-8901-2345",
    email: "dewi.lestari@sidomulyo.desa.id",
    bio: "Mengawal program perlindungan sosial, bantuan pangan non-tunai, penyaluran beasiswa pendidikan desa, serta pelestarian adat kedaerahan luhur.",
    tenure: "2022 - Sekarang"
  },
  {
    id: "pejabat-7",
    name: "Agus Prasetyo",
    role: "Kasi Pelayanan",
    category: "Teknis",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=400&h=400&q=80",
    phone: "0818-9012-3456",
    email: "agus.p@sidomulyo.desa.id",
    bio: "Mengelola sistem posko layanan cepat kelurahan, pengurusan surat izin usaha, pendaftaran nikah warga, serta pusat informasi pengaduan.",
    tenure: "2021 - Sekarang"
  },
  {
    id: "pejabat-8",
    name: "Sumarno",
    role: "Kepala Dusun Krajan",
    category: "Dusun",
    photo: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=facearea&facepad=2&w=400&h=400&q=80",
    phone: "0819-0123-4567",
    email: "sumarno@sidomulyo.desa.id",
    bio: "Menjadi kepanjangan tangan urusan Kepala Desa di dusun Krajan, menjaga kondusivitas warga, menggerakkan aksi kerja bakti gotong royong.",
    tenure: "2019 - Sekarang"
  }
];

const EVENTS_DATA = [
  {
    month: "Jun",
    day: "20",
    title: "Musyawarah Dusun Krajan — Pembahasan RKPDes",
    location: "Balai Dusun Krajan",
    time: "08.00 WIB",
    desc: "Rapat mufakat mengumpulkan usulan pembangunan infrastruktur pemukiman dan lumbung pertanian tahun depan."
  },
  {
    month: "Jun",
    day: "25",
    title: "Posyandu Balita Rutin Bulan Juni",
    location: "Posyandu Melati",
    time: "08.00 WIB",
    desc: "Pemberian nutrisi tambahan kelompok umur balita, imunisasi berkala, serta penyuluhan pencegahan stunting tumbuh kembang anak."
  },
  {
    month: "Jul",
    day: "01",
    title: "Penyaluran BLT Dana Desa Tahap III",
    location: "Kantor Desa Sidomulyo",
    time: "09.00 WIB",
    desc: "Pendistribusian tunai bantuan langsung penopang ekonomi keluarga penerima manfaat secara tertib dan transparan."
  },
  {
    month: "Jul",
    day: "05",
    title: "Gotong Royong Pemeliharaan Jalan Desa",
    location: "Seluruh Dusun (Krajan s.d. Lor)",
    time: "07.00 WIB",
    desc: "Aksi warga bersama aparatur menambal lubang jalan aspal desa serta membersihkan drainase menyambut musim hujan."
  },
  {
    month: "Jul",
    day: "17",
    title: "Peringatan HUT Kemerdekaan RI ke-80",
    location: "Lapangan Sepakbola Desa",
    time: "07.00 WIB",
    desc: "Upacara bendera agung dilanjutkan dengan pawai hasil bumi dan perlombaan rakyat antar dusun."
  }
];

const GALLERY_DATA = [
  {
    title: "Keindahan Terasing Bukit Serayu",
    category: "Geografis",
    imageUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800",
    description: "Sawah terasering subur beririgasi gembur membentang di bawah bayang lereng pegunungan Slamet."
  },
  {
    title: "Kirab Tumpeng Adat Syukuran Bumi",
    category: "Kegiatan Budaya",
    imageUrl: "https://images.unsplash.com/photo-1596742572447-91255aa0d3c5?auto=format&fit=crop&q=80&w=800",
    description: "Pemerintah bersama sesepuh mengarak kerucut hasil kebun sebagai wujud syukur kearifan warga."
  },
  {
    title: "Goresan Canting Batik Tulis Elok",
    category: "Kerajinan Kreatif",
    imageUrl: "https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&q=80&w=800",
    description: "Jari terampil perajin melukis motif gelombang aliran sungai Serayu yang memikat dan bernilai jual tinggi."
  },
  {
    title: "Masa Panen Raya Gapoktan Mandiri",
    category: "Perekonomian",
    imageUrl: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=800",
    description: "Bahu membahu menuai butir beras bernutrisi tinggi didukung lumbung pengering penjemur desa modern."
  },
  {
    title: "Lanskap Aliran Sungai Desa Serbaguna",
    category: "Lingkungan",
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800",
    description: "Urat nadi pengairan pertanian yang tiada henti melayani lahan hijau sempadan sepanjang tahun."
  },
  {
    title: "Gotong Royong Ibu PKK Balai Desa",
    category: "Kemasyarakatan",
    imageUrl: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800",
    description: "Pertemuan bulanan membahas peningkatan nutrisi, sanitasi sehat, dan pemasaran kuliner khas singkong."
  }
];

export default function AboutSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [selectedOfficial, setSelectedOfficial] = useState<Official | null>(null);

  // Filter officials based on selection
  const filteredOfficials = selectedCategory === "Semua" 
    ? OFFICIALS_DATA 
    : OFFICIALS_DATA.filter(o => o.category === selectedCategory);

  return (
    <div id="about-village-page" className="bg-bg-alt/30 pb-20 text-left">
      
      {/* 4.1 Gambar Cover Halaman (Page Cover Banner) */}
      <div 
        id="about-hero-banner" 
        className="relative bg-cover bg-center min-h-[380px] md:min-h-[440px] flex items-center justify-center text-center px-4 md:px-8 py-16"
        style={{ 
          backgroundImage: "linear-gradient(rgba(0, 83, 61, 0.88), rgba(0, 53, 39, 0.94)), url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1600')" 
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(#FFF_1px,transparent_1px)] opacity-5 [background-size:24px_24px] pointer-events-none" />
        <div className="max-w-[1440px] mx-auto w-full relative z-10 space-y-4">
          <div className="flex items-center justify-center gap-2 text-xs md:text-sm text-ivory/70 font-mono">
            <span>Beranda</span>
            <span>&gt;</span>
            <span className="text-amber-400 font-semibold">Tentang Desa</span>
          </div>
                   <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white max-w-4xl mx-auto">
            Tentang Desa Sidomulyo
          </h1>
          <p className="text-sm md:text-lg text-ivory/80 max-w-2xl mx-auto font-light">
            Menelusuri sejarah kejayaan, profil organisasi mufakat, struktur kepemimpinan, agenda giat, serta galeri bentang alam lestari.
          </p>
        </div>
      </div>

      {/* 4.2 Informasi Sejarah Desa */}
      <section id="about-history-section" className="max-w-[1440px] mx-auto px-4 md:px-8 py-16">
        <div className="bg-white rounded-3xl p-6 md:p-10 lg:p-12 border border-gov-green/5 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            
            {/* Left Narrative Text */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-1">
                <span className="text-xs md:text-sm font-mono font-bold text-gov-green tracking-widest uppercase block">
                  SEJARAH DESA
                </span>
                <h2 className="font-serif text-2xl md:text-4xl font-black text-gov-green tracking-tight leading-tight">
                  Asal Usul Desa Sidomulyo
                </h2>
              </div>
              
              <div className="text-sm md:text-base text-txt-dark/80 leading-relaxed font-sans space-y-4">
                <p>
                  Desa Sidomulyo dirintis pada tahun 1938 oleh sekelompok transmigran tangguh dari Jawa yang membuka lahan persawahan subur di kawasan Belitang, Ogan Komering Ulu. Nama <strong>Sidomulyo</strong> disepakati bersama oleh rukun sesepuh pelopor pemukiman baru dari kata **&quot;Sido&quot;** (terlaksana atau terwujud) dan **&quot;Mulyo&quot;** (mulia, makmur, makmur sentosa), mengekspresikan doa agung agar masa depan warga yang menetap di desa baru ini diliputi kemuliaan dan kemakmuran abadi.
                </p>
                <p>
                  Melalui ketekunan tinggi, para transmigrasi membajak ladang tadah hujan menjadi petak sawah terstruktur gembur. Suplai air berlimpah dari saluran aliran irigasi Belitang yang melegenda menjamin ketahanan panen padi yang melimpah ruah sepanjang musim meskipun musim kemarau melintas.
                </p>
                <div className="border-l-4 border-amber-500 pl-4 py-1 italic text-txt-dark bg-amber-50/50 rounded-r-xl">
                  &quot;Tanah gembur irigasi mulia melimpah air, disangga ketekunan jiwa luhur tani, melahirkan generasi budi pekerti luhur di sepanjang sabuk agraris Belitang.&quot;
                </div>
                <p>
                  Seiring berjalannya modernisasi, Desa Sidomulyo bertransformasi menjadi desa mandiri modern. Sidomulyo menyinergikan budidaya padi organik bermutu unggul dengan sentra industri rumah tangga, kriya kerajinan anyaman bambu premium, dan batik tulis nusantara bernilai tinggi.
                </p>
              </div>
            </div>

            {/* Right Images Layout */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-lg border border-gov-green/10 group">
                <img
                  src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800"
                  alt="Bendungan Sungai Sawah Sidomulyo"
                  className="w-full h-[320px] md:h-[400px] object-cover hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-5 text-white">
                  <span className="text-[10px] font-mono tracking-widest text-amber-300 uppercase">DOKUMENTASI KESUBURAN</span>
                  <h4 className="font-serif font-bold text-sm md:text-base mt-1">Lembah Pertanian Terasering Barat Desa</h4>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4.3 Informasi Geografis & Google Maps */}
      <section id="about-geographics-section" className="bg-white border-y border-gov-green/5 py-16">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 space-y-10">
          
          <div className="space-y-2 text-center max-w-2xl mx-auto">
            <span className="text-xs md:text-sm font-mono font-bold text-gov-green tracking-widest uppercase block">
              INFORMASI GEOGRAFIS
            </span>
            <h2 className="font-serif text-2xl md:text-4xl font-extrabold text-txt-dark">
              Lokasi &amp; Batas Wilayah
            </h2>
            <p className="text-xs md:text-sm text-txt-dark/60 font-sans">
              Terletak strategis di Kecamatan Belitang dengan batas tanah desa yang jelas secara hukum administratif.
            </p>
          </div>

          {/* Boundaries Grid Layout (Image 2) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { direction: "Sebelah Utara", detail: "Desa Pujorahayu", district: "Kec. Belitang", emoji: "🧭" },
              { direction: "Sebelah Selatan", detail: "Desa Harjowinangun", district: "Kec. Belitang", emoji: "🧭" },
              { direction: "Sebelah Barat", detail: "Desa Sidodadi", district: "Kec. Belitang", emoji: "🧭" },
              { direction: "Sebelah Timur", detail: "Desa Sido Gede", district: "Kec. Belitang", emoji: "🧭" }
            ].map((bound, index) => (
              <div 
                key={index}
                className="bg-bg-alt/75 border border-gov-green/5 rounded-2xl p-5 hover:border-gov-green/20 hover:bg-white hover:shadow-xs transition-all duration-300 text-left space-y-1 relative overflow-hidden group"
              >
                <div className="absolute right-3 top-3 opacity-15 transform group-hover:scale-110 transition-transform">
                  <span className="text-2xl">{bound.emoji}</span>
                </div>
                <span className="block text-[11px] font-mono text-gov-green font-bold tracking-wide uppercase">
                  {bound.direction}
                </span>
                <span className="block font-serif font-extrabold text-base text-txt-dark">
                  {bound.detail}
                </span>
                <span className="block text-xs text-txt-dark/50">
                  {bound.district}
                </span>
              </div>
            ))}
          </div>

          {/* Interactive Google Map Box Container (Image 2 bottom) */}
          <div className="border border-gov-green/10 rounded-3xl overflow-hidden shadow-sm bg-[#EBF7F3]/40 p-1">
            <div className="bg-white rounded-[22px] overflow-hidden relative">
              {/* Actual Google Maps Platform Iframe integration targeting Sidomulyo, Belitang, OKU Timur */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15919.2621034!2d104.6234!3d-4.1123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e3be75a74ef6fdf%3A0x4039d2cf1d4e740!2sBelitang%2C%20Muda%20Sentosa%2C%20Kec.%20Belitang%2C%20Kabupaten%20Ogan%20Komering%20Ulu%20Timun%2C%20Sumatera%20Selatan!5e0!3m2!1sen!2sid!4v1718712345678!5m2!1sen!2sid" 
                title="Peta Interaktif Desa Sidomulyo"
                width="100%" 
                height="380" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer"
                className="w-full grayscale-[10%] hover:grayscale-0 transition-all duration-500"
              />
              
              {/* Visual Maps overlay details */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm border border-gov-green/10 rounded-2xl p-4 md:p-5 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gov-green/15 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-gov-green" />
                  </div>
                  <div className="text-left space-y-0.5">
                    <h4 className="font-serif font-bold text-sm md:text-base text-gov-green">Peta Wilayah Desa Sidomulyo</h4>
                    <p className="text-xs text-txt-dark/65">Kecamatan Belitang, Kabupaten OKU Timur, Sumatera Selatan • Koordinat: -4.1123° LS, 104.6234° BT</p>
                  </div>
                </div>
                
                <a 
                  href="https://maps.google.com/?q=Belitang,OKU+Timur,Sumatera+Selatan" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-gov-green hover:bg-gov-green-hover text-ivory text-xs px-4 py-2.5 rounded-full font-serif font-semibold inline-flex items-center gap-1.5 transition-colors shrink-0"
                >
                  <span>Buka Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4.4 Informasi Organisasi (Vision, Misi, Values) */}
      <section id="about-organisational-section" className="max-w-[1440px] mx-auto px-4 md:px-8 py-16 space-y-10">
        
        <div className="space-y-2 text-center max-w-2xl mx-auto">
          <span className="text-xs md:text-sm font-mono font-bold text-gov-green tracking-widest uppercase block">
            INFORMASI ORGANISASI
          </span>
          <h2 className="font-serif text-2xl md:text-4xl font-extrabold text-txt-dark">
            Visi, Misi &amp; Nilai-nilai Desa
          </h2>
          <p className="text-xs md:text-sm text-txt-dark/60 font-sans">
            Roda pergerakan pembangunan didasarkan atas komitmen mufakat dan nilai budaya leluhur.
          </p>
        </div>

        {/* Bento Grid (Image 3 layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* VISI block - Left Column */}
          <div className="lg:col-span-5 bg-gov-green text-white rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-xs border border-white/5 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-28 h-28 bg-white/5 rounded-full translate-x-12 -translate-y-12 pointer-events-none" />
            
            <div className="space-y-4 relative z-10">
              <span className="bg-white/15 text-white text-[10px] font-mono tracking-wider px-3.5 py-1.5 rounded-full uppercase inline-block font-bold">
                VISI UTAMA
              </span>
              <p className="font-serif text-xl md:text-2xl lg:text-3.5xl font-bold leading-tight pt-2">
                &quot;Terwujudnya Desa Sidomulyo yang Maju, Mandiri, dan Sejahtera Berbasis Kearifan Lokal.&quot;
              </p>
            </div>

            <div className="pt-8 flex items-center gap-3 border-t border-white/10 mt-6 text-xs text-white/70 font-mono">
              <ShieldCheck className="w-4 h-4 text-amber-300" />
              <span>Ditetapkan melalui Perdes RPJMDes Tahun 2021 S.d. 2027</span>
            </div>
          </div>

          {/* MISI block - Middle Column */}
          <div className="lg:col-span-4 bg-bg-alt/75 border border-gov-green/5 rounded-3xl p-6 md:p-8 space-y-5">
            <span className="text-[10px] font-mono tracking-wider font-bold text-gov-green bg-gov-green/10 px-3.5 py-1.5 rounded-full uppercase inline-block">
              MISI STRATEGIS
            </span>
            
            <ul className="space-y-4 text-left">
              {[
                { num: "1", text: "Meningkatkan kualitas SDM melalui pendidikan & kesehatan" },
                { num: "2", text: "Mengembangkan ekonomi berbasis pertanian dan UMKM lokal" },
                { num: "3", text: "Membangun infrastruktur desa yang merata dan berkualitas" },
                { num: "4", text: "Mewujudkan tata kelola pemerintahan yang transparan" }
              ].map((misi) => (
                <li key={misi.num} className="flex gap-3.5 items-start">
                  <span className="w-6 h-6 rounded-full bg-gov-green text-white flex items-center justify-center font-serif text-xs font-bold shrink-0 mt-0.5">
                    {misi.num}
                  </span>
                  <p className="text-xs md:text-sm text-txt-dark/80 leading-relaxed font-sans font-medium">
                    {misi.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* NILAI-NILAI block - Right Column */}
          <div className="lg:col-span-3 bg-white border border-gov-green/10 rounded-3xl p-6 md:p-8 space-y-5 flex flex-col justify-between">
            <div className="space-y-5">
              <span className="text-[10px] font-mono tracking-wider font-bold text-gov-green bg-gov-green/10 px-3.5 py-1.5 rounded-full uppercase inline-block">
                NILAI-NILAI UTAMA
              </span>
              
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "Gotong Royong",
                  "Kejujuran",
                  "Kebersamaan",
                  "Inovasi",
                  "Keberlanjutan",
                  "Kearifan Lokal"
                ].map((val, idx) => (
                  <span 
                    key={idx}
                    className="px-3 py-2 rounded-full bg-bg-alt text-gov-green text-[11px] font-sans font-semibold border border-gov-green/5"
                  >
                    {val}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-[11px] text-txt-dark/50 leading-relaxed font-sans pt-4 border-t border-gov-green/5">
              Nilai luhur yang dijadikan perekat sosial masyarakat di setiap program dusun.
            </p>
          </div>

        </div>
      </section>

      {/* 4.5 Informasi Pejabat & Struktur Organisasi */}
      <section id="about-officials-section" className="bg-white border-y border-gov-green/5 py-16">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 space-y-12">
          
          <div className="space-y-2 text-center max-w-2xl mx-auto">
            <span className="text-xs md:text-sm font-mono font-bold text-gov-green tracking-widest uppercase block">
              PEJABAT DESA
            </span>
            <h2 className="font-serif text-2xl md:text-4xl font-extrabold text-txt-dark">
              Struktur Organisasi Pemerintah Desa
            </h2>
            <p className="text-xs md:text-sm text-txt-dark/60 font-sans">
              Menampilkan hierarki jabatan serta daftar perangkat desa aktif yang siap melayani dengan mufakat.
            </p>
          </div>

          {/* VISUAL HIERARCHY TREE CHART SECTION (Gambar Struktur Organisasi) */}
          <div className="bg-bg-alt/45 border border-gov-green/5 rounded-3xl p-6 md:p-10 space-y-8 select-none overflow-x-auto">
            <h3 className="font-serif font-bold text-center text-sm md:text-base text-gov-green/80 uppercase tracking-widest">
              Visual Struktur Jabatan Pemerintahan
            </h3>
            
            <div className="min-w-[680px] flex flex-col items-center py-4">
              
              {/* Row 1: Kepala Desa */}
              <div className="flex flex-col items-center">
                <div className="bg-gov-green text-white border border-gov-green/20 px-8 py-3.5 rounded-2xl shadow-xs text-center border-b-4 border-b-amber-400">
                  <span className="block text-[9px] font-mono tracking-widest text-amber-300 uppercase leading-none font-bold">PIMPINAN</span>
                  <span className="block font-serif font-extrabold text-sm md:text-base pt-0.5">Ahmad Fauzi, S.Sos</span>
                  <span className="block text-[11px] text-white/80 font-mono font-bold pt-0.5">Kepala Desa</span>
                </div>
                
                {/* Vertical Line 1 */}
                <div className="h-6 w-0.5 bg-gov-green" />
              </div>

              {/* Connector horizontal & vertical to Sekretariat and Teknis */}
              <div className="w-[80%] flex items-center justify-center relative">
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gov-green" />
              </div>

              {/* Row 2: Columns side by side (Secretary & Technical staff) */}
              <div className="w-full grid grid-cols-3 gap-6 pt-6 relative">
                {/* Connector T lines */}
                <div className="absolute top-0 left-[16.6%] bottom-full w-0.5 h-6 bg-gov-green" />
                <div className="absolute top-0 left-[50%] bottom-full w-0.5 h-6 bg-gov-green" />
                <div className="absolute top-0 left-[83.3%] bottom-full w-0.5 h-6 bg-gov-green" />

                {/* Col 1: Sekretariat row under Secretary */}
                <div className="flex flex-col items-center space-y-4">
                  <div className="bg-white border-2 border-gov-green/45 px-5 py-3 rounded-xl shadow-3xs text-center w-full max-w-[200px]">
                    <span className="block text-[9px] font-mono tracking-wider text-txt-dark/50 uppercase leading-none">ADMINISTRASI</span>
                    <span className="block font-serif font-extrabold text-xs text-gov-green pt-0.5">Slamet Riyadi</span>
                    <span className="block text-[10px] text-txt-dark/70 font-sans">Sekretaris Desa</span>
                  </div>

                  <div className="h-4 w-0.5 bg-gov-green/30" />

                  {/* Sub cards */}
                  <div className="w-full max-w-[220px] bg-white/85 rounded-xl p-3 border border-gov-green/5 space-y-2">
                    <div className="bg-bg-alt/75 p-1.5 rounded text-center text-[11px]">
                      <span className="block font-serif font-bold text-txt-dark">Sri Wahyuni, A.Md</span>
                      <span className="block text-[9px] text-txt-dark/50">Kaur Keuangan</span>
                    </div>
                    <div className="bg-bg-alt/75 p-1.5 rounded text-center text-[11px]">
                      <span className="block font-serif font-bold text-txt-dark">Bambang Sutrisno</span>
                      <span className="block text-[9px] text-txt-dark/50">Kaur Perencanaan</span>
                    </div>
                  </div>
                </div>

                {/* Col 2: Kasi Teknis */}
                <div className="flex flex-col items-center space-y-4">
                  <div className="bg-white border-2 border-gov-green/45 px-5 py-3 rounded-xl shadow-3xs text-center w-full max-w-[200px]">
                    <span className="block text-[9px] font-mono tracking-wider text-txt-dark/50 uppercase leading-none">URUSAN UTAMA</span>
                    <span className="block font-serif font-extrabold text-xs text-gov-green pt-0.5">Sekretariat Teknis</span>
                    <span className="block text-[10px] text-txt-dark/70 font-sans">Kepengurusan Lapangan</span>
                  </div>

                  <div className="h-4 w-0.5 bg-gov-green/30" />

                  <div className="w-full max-w-[220px] bg-white/85 rounded-xl p-3 border border-gov-green/5 space-y-2">
                    <div className="bg-bg-alt/75 p-1.5 rounded text-center text-[11px]">
                      <span className="block font-serif font-bold text-txt-dark">Heru Setiawan</span>
                      <span className="block text-[9px] text-txt-dark/50">Kasi Pemerintahan</span>
                    </div>
                    <div className="bg-bg-alt/75 p-1.5 rounded text-center text-[11px]">
                      <span className="block font-serif font-bold text-txt-dark">Dewi Lestari, S.Pd</span>
                      <span className="block text-[9px] text-txt-dark/50">Kasi Kesejahteraan</span>
                    </div>
                    <div className="bg-bg-alt/75 p-1.5 rounded text-center text-[11px]">
                      <span className="block font-serif font-bold text-txt-dark">Agus Prasetyo</span>
                      <span className="block text-[9px] text-txt-dark/50">Kasi Pelayanan</span>
                    </div>
                  </div>
                </div>

                {/* Col 3: Dusun / Kemasyarakatan */}
                <div className="flex flex-col items-center space-y-4">
                  <div className="bg-white border-2 border-gov-green/45 px-5 py-3 rounded-xl shadow-3xs text-center w-full max-w-[200px]">
                    <span className="block text-[9px] font-mono tracking-wider text-txt-dark/50 uppercase leading-none">KEWILAYAHAN</span>
                    <span className="block font-serif font-extrabold text-xs text-gov-green pt-0.5">Sumarno</span>
                    <span className="block text-[10px] text-txt-dark/70 font-sans">Kepala Dusun Krajan</span>
                  </div>

                  <div className="h-4 w-0.5 bg-gov-green/30" />

                  <div className="w-full max-w-[220px] bg-white/85 rounded-xl p-3 border border-gov-green/5 text-center">
                    <div className="p-2 border border-dashed border-gov-green/20 rounded-lg text-[10px] font-mono text-txt-dark/60 leading-normal">
                      Membawahi 5 Kepala Dusun Wilayah Administrasi serta perwakilan RT/RW Desa Sidomulyo.
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>

          {/* CLASSIFICATION FILTERS (Klasifikasi / Tipe Jabatan) */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
            {["Semua", "Kepala Desa", "Sekretariat", "Teknis", "Dusun"].map((cat) => {
              const count = cat === "Semua" 
                ? OFFICIALS_DATA.length 
                : OFFICIALS_DATA.filter(o => o.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2.5 rounded-full font-serif font-semibold text-xs tracking-wide transition-all duration-300 flex items-center gap-1.5 border ${
                    selectedCategory === cat 
                      ? "bg-gov-green text-white border-gov-green shadow-xs" 
                      : "bg-bg-alt text-gov-green border-gov-green/10 hover:bg-gov-green/5"
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[10px] p-1 rounded-full font-mono font-bold leading-none ${
                    selectedCategory === cat ? "bg-white/25 text-white" : "bg-gov-green/10 text-gov-green"
                  }`}>{count}</span>
                </button>
              );
            })}
          </div>

          {/* STAFFF CARDS GRID (Daftar Pejabat Desa with quick trigger) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredOfficials.map((person) => (
                <motion.div
                  key={person.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedOfficial(person)}
                  className="bg-bg-alt/45 border border-gov-green/5 hover:border-gov-green/20 hover:bg-white rounded-3xl p-5 text-center space-y-4 hover:shadow-sm cursor-pointer group transition-all duration-300 select-none relative"
                >
                  {/* Category Pill Tag */}
                  <span className="absolute top-4 right-4 bg-gov-green/10 text-gov-green text-[9px] font-mono tracking-widest font-black uppercase px-2 py-1 rounded">
                    {person.category}
                  </span>

                  {/* Circle Portrait Photo */}
                  <div className="relative w-28 h-28 mx-auto rounded-full overflow-hidden border-2 border-gov-green/15 group-hover:border-gov-green transition-colors duration-300 shadow-3xs">
                    <img
                      src={person.photo}
                      alt={person.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Profile info text labels */}
                  <div className="space-y-1">
                    <h4 className="font-serif font-black text-base text-txt-dark group-hover:text-gov-green transition-colors leading-tight">
                      {person.name}
                    </h4>
                    <p className="text-xs font-mono font-bold text-gov-green">
                      {person.role}
                    </p>
                    <p className="text-[10px] font-sans text-txt-dark/45">
                      Masa Kerja: {person.tenure}
                    </p>
                  </div>

                  {/* Phone contact line quick button */}
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-gov-green/80 bg-white group-hover:bg-gov-green/5 border border-gov-green/5 px-3 py-1.5 rounded-full font-bold">
                    <Phone className="w-3 h-3 text-amber-500" />
                    <span>{person.phone}</span>
                  </span>

                  {/* Interactive callout */}
                  <div className="pt-2 flex items-center justify-center gap-1 text-[10px] text-gov-green font-serif font-semibold group-hover:translate-x-1 transition-transform">
                    <span>Lihat Detail Profil</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* 4.6 Jadwal / Informasi Kegiatan Desa */}
      <section id="about-schedule-section" className="max-w-[1440px] mx-auto px-4 md:px-8 py-16 space-y-10">
        
        <div className="space-y-2 text-center max-w-2xl mx-auto">
          <span className="text-xs md:text-sm font-mono font-bold text-gov-green tracking-widest uppercase block">
            JADWAL KEGIATAN
          </span>
          <h2 className="font-serif text-2xl md:text-4xl font-extrabold text-txt-dark">
            Agenda Desa Bulan Juni–Juli 2025
          </h2>
          <p className="text-xs md:text-sm text-txt-dark/60 font-sans">
            Pastikan kehadiran dan peran aktif Anda pada agenda mufakat maupun program gotong royong warga.
          </p>
        </div>

        {/* Clean styled calendar rows list (Image 5) */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {EVENTS_DATA.map((evo, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.3 }}
              className="bg-white rounded-2xl p-5 border border-gov-green/5 shadow-3xs flex flex-col sm:flex-row items-start sm:items-center gap-5 hover:border-gov-green/15 transition-colors text-left"
            >
              {/* Green/Cyan calendar block visual */}
              <div className="bg-gov-green text-white w-14 h-14 md:w-16 md:h-16 rounded-2xl flex flex-col items-center justify-center shrink-0 border-b-4 border-amber-500 shadow-3xs">
                <span className="text-[10px] font-mono uppercase tracking-widest text-ivory/80 leading-none">{evo.month}</span>
                <span className="text-xl md:text-2xl font-serif font-extrabold leading-none pt-1">{evo.day}</span>
              </div>

              {/* Text content details info */}
              <div className="space-y-1.5 grow">
                <h4 className="font-serif font-extrabold text-base md:text-lg text-gov-green leading-snug">
                  {evo.title}
                </h4>
                <p className="text-xs text-txt-dark/65 font-sans">
                  {evo.desc}
                </p>
                
                {/* Secondary metadata badges line */}
                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-txt-dark/70 pt-0.5">
                  <span className="flex items-center gap-1 bg-bg-alt px-2.5 py-1 rounded">
                    <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>{evo.location}</span>
                  </span>
                  <span className="flex items-center gap-1 bg-bg-alt px-2.5 py-1 rounded">
                    <Clock className="w-3.5 h-3.5 text-gov-green shrink-0" />
                    <span>{evo.time}</span>
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4.7 Galeri / Dokumentasi Desa */}
      <section id="about-gallery-section" className="bg-white border-y border-gov-green/5 py-16">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 space-y-10">
          
          <div className="space-y-2 text-center max-w-2xl mx-auto">
            <span className="text-xs md:text-sm font-mono font-bold text-gov-green tracking-widest uppercase block">
              GALERI DESA
            </span>
            <h2 className="font-serif text-2xl md:text-4xl font-extrabold text-txt-dark">
              Dokumentasi Desa Sidomulyo
            </h2>
            <p className="text-xs md:text-sm text-txt-dark/60 font-sans">
              Menampilkan karya seni, suasana pertanian, tradisi kebudayaan, serta lanskap pesisir sungai asri desa kami.
            </p>
          </div>

          {/* Grid layout gallery with hover magnifying effects (Image 6) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_DATA.map((gal, idx) => (
              <div 
                key={idx}
                className="group bg-bg-alt rounded-3xl overflow-hidden border border-gov-green/5 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div className="overflow-hidden relative h-56 md:h-64 shrink-0">
                  <img
                    src={gal.imageUrl}
                    alt={gal.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Category floating pill top/left */}
                  <span className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white font-mono text-[9px] tracking-widest font-black uppercase px-2.5 py-1 rounded-sm">
                    {gal.category}
                  </span>
                </div>
                
                <div className="p-5 text-left space-y-2">
                  <h4 className="font-serif font-black text-sm md:text-base text-gov-green leading-snug">
                    {gal.title}
                  </h4>
                  <p className="text-xs text-txt-dark/70 font-sans leading-relaxed">
                    {gal.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>



      {/* DETAILED MODAL POPUP FOR SINGLE OFFICIAL (Detail Informasi Pejabat) */}
      <AnimatePresence>
        {selectedOfficial && (
          <motion.div 
            id="official-profile-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedOfficial(null)}
          >
            <motion.div 
              id="official-profile-modal-body"
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-gov-green/10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header colored banner */}
              <div className="bg-gov-green p-6 text-white relative">
                <button 
                  onClick={() => setSelectedOfficial(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                <span className="text-[9px] font-mono tracking-widest text-amber-300 uppercase block leading-none font-bold">PROFIL DETIL PEJABAT</span>
                <h3 className="font-serif font-black text-xl md:text-2xl pt-1 pr-6 leading-tight">{selectedOfficial.name}</h3>
                <p className="text-xs font-mono font-bold text-white/80">{selectedOfficial.role}</p>
              </div>

              {/* Body Content */}
              <div className="p-6 md:p-8 space-y-6">
                
                {/* Photo & Contacts Section */}
                <div className="flex gap-5 items-center">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-gov-green/20 shrink-0 shadow-3xs">
                    <img 
                      src={selectedOfficial.photo} 
                      alt={selectedOfficial.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Interactive Details */}
                  <div className="space-y-1.5 text-left">
                    <div className="flex items-center gap-2 text-xs font-mono">
                      <span className="font-semibold text-gov-green">Lembaga:</span>
                      <span className="text-txt-dark/70 font-semibold">{selectedOfficial.category}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono">
                      <span className="font-semibold text-gov-green">Tenure:</span>
                      <span className="text-txt-dark/70">{selectedOfficial.tenure}</span>
                    </div>
                  </div>
                </div>

                {/* Narrative Biography Statement */}
                <div className="space-y-1 bg-bg-alt p-4 rounded-2xl border border-gov-green/5 text-left">
                  <span className="text-[10px] font-mono font-extrabold text-gov-green uppercase tracking-wide">Tugas Pokok &amp; Fungsi Kerja:</span>
                  <p className="text-xs md:text-sm text-txt-dark/85 leading-relaxed pt-1 select-none whitespace-pre-wrap">
                    {selectedOfficial.bio}
                  </p>
                </div>

                {/* Communication contact rows */}
                <div className="space-y-3 pt-2">
                  <a 
                    href={`tel:${selectedOfficial.phone}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-bg-alt/75 hover:bg-gov-green/5 border border-gov-green/5 text-xs text-txt-dark/85 leading-none transition-colors"
                  >
                    <Phone className="w-4 h-4 text-amber-500" />
                    <div className="text-left">
                      <span className="block text-[9px] text-txt-dark/45 uppercase leading-none font-bold">NOMOR HP / WA</span>
                      <span className="block pt-1 font-mono font-bold text-gov-green">{selectedOfficial.phone}</span>
                    </div>
                  </a>

                  <a 
                    href={`mailto:${selectedOfficial.email}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-bg-alt/75 hover:bg-gov-green/5 border border-gov-green/5 text-xs text-txt-dark/85 leading-none transition-colors"
                  >
                    <Mail className="w-4 h-4 text-gov-green" />
                    <div className="text-left">
                      <span className="block text-[9px] text-txt-dark/45 uppercase leading-none font-bold">ALAMAT EMAIL RESMI</span>
                      <span className="block pt-1 font-mono font-bold text-gov-green">{selectedOfficial.email}</span>
                    </div>
                  </a>
                </div>

              </div>

              {/* Footer row */}
              <div className="bg-bg-alt px-6 py-4 flex items-center justify-between border-t border-gov-green/5">
                <span className="text-[10px] text-txt-dark/40 font-mono">ID: {selectedOfficial.id} • Aktif</span>
                <button 
                  onClick={() => setSelectedOfficial(null)}
                  className="bg-gov-green text-white px-4 py-2 rounded-xl text-xs font-serif font-bold hover:bg-gov-green-hover transition-colors shadow-3xs"
                >
                  Tutup Detail
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
