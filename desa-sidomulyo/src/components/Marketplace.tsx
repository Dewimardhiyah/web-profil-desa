import React, { useState, useMemo } from "react";
import { 
  Search, 
  ArrowLeft, 
  Star, 
  Share2, 
  Facebook, 
  Twitter, 
  Link, 
  Check, 
  ShoppingBag, 
  MapPin, 
  Phone, 
  MessageSquare,
  AlertCircle,
  TrendingUp,
  Tag,
  CheckCircle,
  Copy,
  Info
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Product {
  id: string;
  name: string;
  category: "Pertanian & Pangan" | "Kerajinan Tangan" | "Kuliner Lokal" | "Peternakan";
  price: number;
  unit: string;
  originalPrice?: number;
  imageUrl: string;
  seller: string;
  sellerPhoto?: string;
  sellerBio?: string;
  contactNumber: string;
  rating: number;
  reviewsCount: number;
  salesCount: number;
  isAvailable: boolean;
  description: string;
}

const PRODUCTS_DATA: Product[] = [
  {
    id: "prod-1",
    name: "Madu Hutan Asli Sidomulyo",
    category: "Pertanian & Pangan",
    price: 75000,
    unit: "botol 350ml",
    imageUrl: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=800",
    seller: "Gapoktan Mugi Lestari",
    sellerPhoto: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=facearea&facepad=2&w=150&h=150&q=80",
    sellerBio: "Gabungan kelompok tani utama Desa Sidomulyo berkomitmen menyediakan komoditas pangan sehat langsung dari tepian sabuk tani Belitang.",
    contactNumber: "628123456789",
    rating: 4.9,
    reviewsCount: 123,
    salesCount: 123,
    isAvailable: true,
    description: "Madu murni dari lebah hutan yang dipanen secara alami di area pepohonan rindang sekitar Desa Sidomulyo. Dipanen secara alami tanpa campuran gula atau bahan pengawet. Kaya akan enzim, antioksidan, dan mineral alami. Cocok untuk konsumsi langsung, campuran minuman, atau bahan masakan."
  },
  {
    id: "prod-2",
    name: "Beras Organik Sido Subur Prima",
    category: "Pertanian & Pangan",
    price: 24500,
    unit: "kg",
    originalPrice: 28000,
    imageUrl: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800",
    seller: "Gapoktan Mugi Lestari",
    sellerPhoto: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=facearea&facepad=2&w=150&h=150&q=80",
    sellerBio: "Gabungan kelompok tani utama Desa Sidomulyo berkomitmen menyediakan komoditas pangan sehat langsung dari tepian sabuk tani Belitang.",
    contactNumber: "628123456789",
    rating: 4.8,
    reviewsCount: 256,
    salesCount: 256,
    isAvailable: true,
    description: "Beras pilihan unggul berkualitas tinggi hasil budidaya persawahan organik beririgasi teknis Belitang. Sangat kaya akan serat harian, rendah indeks glikemik, bebas ampas daki, serta bebas dari pestisida buatan."
  },
  {
    id: "prod-3",
    name: "Kain Batik Tulis Sidomulyo Indah",
    category: "Kerajinan Tangan",
    price: 350000,
    unit: "pcs",
    originalPrice: 380000,
    imageUrl: "https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&q=80&w=800",
    seller: "Batik Canting Mas",
    sellerPhoto: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=facearea&facepad=2&w=150&h=150&q=80",
    sellerBio: "Kelompok pembatik wanita binaan TP-PKK Desa Sidomulyo, melestarikan corak motif nustantara dalam anyaman kain batik tulis berkualitas ekspor.",
    contactNumber: "628134567890",
    rating: 4.9,
    reviewsCount: 42,
    salesCount: 42,
    isAvailable: true,
    description: "Batik tulis tangan motif fauna flora khas kriya kedaerahan. Dibuat menggunakan bahan katun primisima premium dengan pewarna serat alam yang ramah lingkungan dan tidak gampang luntur."
  },
  {
    id: "prod-4",
    name: "Tas Elegan Anyaman Bambu",
    category: "Kerajinan Tangan",
    price: 85000,
    unit: "pcs",
    imageUrl: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800",
    seller: "Seni Anyaman Bambu Indah",
    sellerPhoto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=150&h=150&q=80",
    sellerBio: "Pengrajin bambu tradisional yang mengutamakan kerapihan anyaman tangan dan ketahanan material bambu apus gunung.",
    contactNumber: "628156789012",
    rating: 4.7,
    reviewsCount: 89,
    salesCount: 89,
    isAvailable: true,
    description: "Tas jinjing wanita dari anyaman serat bambu pilihan yang dihaluskan. Kuat, tahan jamur, dan memiliki sentuhan pelapis mengkilap yang artistik. Sangat modis untuk belanja minim sampah maupun wadah parcel hantaran."
  },
  {
    id: "prod-5",
    name: "Camilan Kripik Singkong Gurih",
    category: "Kuliner Lokal",
    price: 15000,
    unit: "bungkus 250g",
    imageUrl: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&q=80&w=800",
    seller: "Dapur Manis Barokah",
    sellerPhoto: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=facearea&facepad=2&w=150&h=150&q=80",
    sellerBio: "Home industry kuliner desa memproduksi keripik dan kue tradisional dengan resep murni tanpa penyedap berlebih.",
    contactNumber: "628145678901",
    rating: 4.6,
    reviewsCount: 520,
    salesCount: 520,
    isAvailable: true,
    description: "Keripik singkong renyah hasil petikan lahan tumpang sari desa. Diiris tipis, dibumbui rempah bawang merah dan ketumbar ulek, digoreng garing menghasilkan camilan lezat tanpa pengawet."
  },
  {
    id: "prod-6",
    name: "Susu Kambing Etawa Segar",
    category: "Peternakan",
    price: 18000,
    unit: "botol 250ml",
    imageUrl: "https://images.unsplash.com/photo-1527018601619-a508a2be00cd?auto=format&fit=crop&q=80&w=800",
    seller: "Kelompok Ternak Etawa Mulyo",
    sellerPhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=150&h=150&q=80",
    sellerBio: "Peternakan kambing pilihan binaan kedokteran hewan daerah, memproduksi susu steril kaya protein nabati dan kalsium murni.",
    contactNumber: "628167890123",
    rating: 4.9,
    reviewsCount: 78,
    salesCount: 78,
    isAvailable: false,
    description: "Susu kambing etawa segar murni yang diperah steril setiap pagi subuh. Berkhasiat baik bagi kesehatan pernapasan, pencernaan, serta penguat imunitas tubuh alami."
  },
  {
    id: "prod-7",
    name: "Telur Bebek Asin Bakar Masir",
    category: "Peternakan",
    price: 30000,
    unit: "mika isi 6 pcs",
    imageUrl: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&q=80&w=800",
    seller: "Kelompok Ternak Etawa Mulyo",
    sellerPhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=150&h=150&q=80",
    sellerBio: "Peternakan kambing pilihan binaan kedokteran hewan daerah, memproduksi susu steril kaya protein nabati dan kalsium murni.",
    contactNumber: "628167890123",
    rating: 4.8,
    reviewsCount: 165,
    salesCount: 165,
    isAvailable: true,
    description: "Telur bebek pilihan yang diasinkan tradisional dengan adonan abu gosok dan tanah liat berkualitas tinggi selama 14 hari, kemudian dibakar menghasilkan tekstur kuning telur yang berpasir (masir) dan gurih wangi."
  }
];

export default function Marketplace() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua Produk");
  const [sortBy, setSortBy] = useState<"populer" | "murah" | "mahal">("populer");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Categories mapping
  const categories = [
    { label: "Semua Produk", icon: "🛒", count: PRODUCTS_DATA.length },
    { label: "Pertanian & Pangan", icon: "🌽", count: PRODUCTS_DATA.filter(p => p.category === "Pertanian & Pangan").length },
    { label: "Kerajinan Tangan", icon: "🧶", count: PRODUCTS_DATA.filter(p => p.category === "Kerajinan Tangan").length },
    { label: "Kuliner Lokal", icon: "🍲", count: PRODUCTS_DATA.filter(p => p.category === "Kuliner Lokal").length },
    { label: "Peternakan", icon: "🐓", count: PRODUCTS_DATA.filter(p => p.category === "Peternakan").length }
  ];

  // Advanced Search and category filtering
  const filteredProducts = useMemo(() => {
    return PRODUCTS_DATA.filter((p) => {
      const matchesCategory = selectedCategory === "Semua Produk" || p.category === selectedCategory;
      const matchesSearch = 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.seller.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === "murah") return a.price - b.price;
      if (sortBy === "mahal") return b.price - a.price;
      return b.salesCount - a.salesCount; // "populer"
    });
  }, [selectedCategory, searchQuery, sortBy]);

  // Recommendations other products from same seller or other premium products
  const merchantOtherProducts = useMemo(() => {
    if (!selectedProduct) return [];
    const sameSeller = PRODUCTS_DATA.filter(
      (p) => p.seller === selectedProduct.seller && p.id !== selectedProduct.id
    );
    if (sameSeller.length > 0) return sameSeller;
    // Fallback recommendation if seller has only 1 product
    return PRODUCTS_DATA.filter((p) => p.id !== selectedProduct.id).slice(0, 3);
  }, [selectedProduct]);

  // Format IDR Money
  const formatIDR = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(num);
  };

  // Trigger WhatsApp Checkout Checkout
  const handleWhatsAppCheckout = (p: Product) => {
    const waText = `Halo Kak ${p.seller}, saya bermaksud untuk memesan produk "${p.name}" seharga ${formatIDR(p.price)} / ${p.unit} dari katalog Lapak Desa Sidomulyo. 

Apakah produk ini masih tersedia dan bagaimana tata cara pengirimannya? Terima kasih!`;
    const waUrl = `https://wa.me/${p.contactNumber}?text=${encodeURIComponent(waText)}`;
    window.open(waUrl, "_blank");
  };

  // Copy product link to Clipboard / Share toast
  const triggerShareAction = (p: Product, platform: "wa" | "fb" | "tw" | "copy") => {
    const shareText = `Yuk beli "${p.name}" berkualitas langsung dari warga UMKM Desa Sidomulyo: ${window.location.origin}/lapak?id=${p.id}`;
    
    if (platform === "copy") {
      navigator.clipboard.writeText(shareText);
      setToastMessage("Tautan produk berhasil disalin!");
      setTimeout(() => setToastMessage(null), 3000);
    } else {
      let url = "";
      if (platform === "wa") {
        url = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
      } else if (platform === "fb") {
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`;
      } else if (platform === "tw") {
        url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;
      }
      window.open(url, "_blank");
    }
  };

  return (
    <div className="bg-bg-alt/30 min-h-screen text-txt-dark pb-16 font-sans">
      
      {/* Toast alert notice */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-50 bg-gov-green text-white px-5 py-3.5 rounded-xl shadow-lg border border-white/10 flex items-center gap-2.5"
          >
            <CheckCircle className="w-5 h-5 text-amber-300" />
            <span className="text-xs md:text-sm font-semibold">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!selectedProduct ? (
          /* PAGE 5.3: KATALOG PRODUK GRID (MAIN VIEW) */
          <motion.div
            key="catalog-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            {/* Header Banner Block mirroring Figma */}
            <div 
              className="bg-gov-green text-left text-ivory py-16 px-4 md:px-8 relative overflow-hidden"
              style={{
                backgroundImage: "linear-gradient(rgba(0, 83, 61, 0.94), rgba(0, 53, 39, 0.97)), url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1600')"
              }}
            >
              <div className="max-w-[1440px] mx-auto space-y-4 relative z-10">
                <div className="flex items-center gap-2 text-xs md:text-sm text-ivory/75 font-mono">
                  <span>Beranda</span>
                  <span>&gt;</span>
                  <span className="text-amber-400 font-semibold">Lapak Kampung</span>
                </div>
                <h1 className="font-serif text-3xl md:text-5xl font-black tracking-tight leading-tight">
                  Lapak Desa Sidomulyo
                </h1>
                <p className="text-sm md:text-base text-ivory/80 max-w-3xl leading-relaxed">
                  Temukan produk UMKM, pertanian, kerajinan, dan kuliner lokal berkualitas dari warga Desa Sidomulyo. Seluruh transaksi mengalir langsung 100% tanpa komisi ke pengrajin pedesaan binaan.
                </p>
              </div>
            </div>

            {/* Advance Filters & Search Section in White Island Card */}
            <div className="max-w-[1440px] mx-auto px-4 md:px-8 -mt-12 relative z-20">
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-gov-green/5 shadow-md space-y-6">
                
                {/* 5.2 Advance Search Input Bar */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <Search className="w-5 h-5 text-gov-green/60" />
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari produk, pelapak, atau kategori..."
                    className="w-full pl-12 pr-4 py-4 bg-bg-alt border border-gov-green/10 rounded-2xl text-sm md:text-base text-txt-dark placeholder:text-txt-dark/40 focus:outline-hidden focus:border-gov-green focus:bg-white transition-all shadow-3xs"
                  />
                </div>

                {/* 5.1 Kategori Produk (Tags selector mimicking image 1) */}
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  {categories.map((cat) => (
                    <button
                      key={cat.label}
                      onClick={() => setSelectedCategory(cat.label)}
                      className={`px-5 py-3 rounded-full font-serif font-bold text-xs tracking-wide transition-all duration-300 flex items-center gap-2 border ${
                        selectedCategory === cat.label
                          ? "bg-gov-green text-white border-gov-green shadow-xs"
                          : "bg-bg-alt text-gov-green border-gov-green/10 hover:bg-gov-green/5"
                      }`}
                    >
                      <span className="text-base leading-none">{cat.icon}</span>
                      <span>{cat.label}</span>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-mono font-bold leading-none ${
                        selectedCategory === cat.label ? "bg-white/20 text-white" : "bg-gov-green/10 text-gov-green"
                      }`}>{cat.count}</span>
                    </button>
                  ))}
                </div>

              </div>
            </div>

            {/* Catalog Grid of products */}
            <div className="max-w-[1440px] mx-auto px-4 md:px-8 space-y-6 text-left">
              
              {/* Count status bar */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gov-green/5 pb-4">
                <span className="text-xs md:text-sm font-mono tracking-wider font-extrabold text-gov-green uppercase">
                  {filteredProducts.length} PRODUK TERSEDIA
                </span>
                
                {/* Sorter Selector */}
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-txt-dark/50">Diurutkan:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-white border border-gov-green/10 px-3 py-1.5 rounded-xl font-serif font-bold text-gov-green focus:outline-hidden text-xs"
                  >
                    <option value="populer">Terpopuler (Penjualan)</option>
                    <option value="murah">Harga Terendah</option>
                    <option value="mahal">Harga Tertinggi</option>
                  </select>
                </div>
              </div>

              {/* Grid content */}
              {filteredProducts.length === 0 ? (
                <div className="bg-white rounded-3xl py-20 px-4 text-center border border-gov-green/5 space-y-4">
                  <AlertCircle className="w-12 h-12 text-amber-500 mx-auto" />
                  <h3 className="font-serif text-lg font-bold text-txt-dark">Produk Tidak Ditemukan</h3>
                  <p className="text-xs md:text-sm text-txt-dark/60 max-w-sm mx-auto">
                    Maaf, hasil pencarian kata kunci &quot;{searchQuery}&quot; tidak cocok dengan portofolio lapak UMKM saat ini. Silakan cari kategori lain.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {filteredProducts.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => {
                        setSelectedProduct(p);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="bg-white border border-gov-green/5 rounded-3xl overflow-hidden shadow-2xs hover:shadow-md cursor-pointer group flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
                    >
                      {/* Photo banner */}
                      <div className="relative h-52 md:h-56 overflow-hidden bg-bg-alt shrink-0 select-none">
                        <img
                          src={p.imageUrl}
                          alt={p.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        
                        {/* Status ketersediaan badge */}
                        <span className={`absolute top-4 left-4 text-[9px] font-mono tracking-wider font-bold uppercase px-2.5 py-1 rounded shadow-3xs ${
                          p.isAvailable 
                            ? "bg-emerald-600/90 text-white" 
                            : "bg-gray-500/90 text-white"
                        }`}>
                          {p.isAvailable ? "✓ Tersedia" : "Sedang Kosong"}
                        </span>

                        {/* Category small floating icon design tag */}
                        <span className="absolute top-4 right-4 bg-black/40 backdrop-blur-md text-white text-[10px] w-7 h-7 rounded-full flex items-center justify-center">
                          {p.category === "Pertanian & Pangan" ? "🌽" : p.category === "Kerajinan Tangan" ? "🧶" : p.category === "Kuliner Lokal" ? "🍲" : "🐓"}
                        </span>
                      </div>

                      {/* Info & pricing content */}
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <span className="block text-[10px] font-mono tracking-widest font-bold text-gov-green uppercase">
                            {p.category}
                          </span>
                          <h3 className="font-serif font-black text-sm md:text-base text-txt-dark group-hover:text-gov-green transition-colors leading-snug line-clamp-2">
                            {p.name}
                          </h3>
                        </div>

                        {/* Pricing rating sales row */}
                        <div className="space-y-3 pt-3 border-t border-gov-green/5">
                          <div className="flex items-baseline justify-between">
                            <span className="font-serif font-bold text-gov-green text-sm md:text-base">
                              {formatIDR(p.price)}
                              <span className="text-[10px] text-txt-dark/50 font-sans font-medium"> / {p.unit}</span>
                            </span>
                          </div>

                          <div className="flex items-center justify-between text-[11px] text-txt-dark/65 font-sans">
                            <span className="truncate max-w-[130px]">Pelapak: <strong>{p.seller}</strong></span>
                            <div className="flex items-center gap-1 shrink-0 bg-amber-50 text-amber-800 px-2 py-0.5 rounded">
                              <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                              <span>{p.rating} ({p.salesCount})</span>
                            </div>
                          </div>
                        </div>

                      </div>

                      {/* Hover action callout */}
                      <div className="bg-bg-alt/50 group-hover:bg-gov-green/5 py-3 text-center text-xs font-serif font-bold text-gov-green border-t border-gov-green/5 transition-colors">
                        <span>Lihat Detail Lebih Lengkap</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          </motion.div>
        ) : (
          /* PAGE 5.4: DETAIL INFORMASI PRODUK (SINGLE PRODUCT PAGE VIEW) */
          <motion.div
            key="product-detail-view"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="max-w-[1440px] mx-auto px-4 md:px-8 py-10 space-y-8 text-left"
          >
            {/* Header / Breadcrumbs and Back button */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gov-green/5 pb-5">
              <button
                onClick={() => setSelectedProduct(null)}
                className="inline-flex items-center gap-2 text-xs md:text-sm font-serif font-bold text-gov-green hover:text-gov-green-hover bg-gov-green/5 hover:bg-gov-green/10 px-4 py-2.5 rounded-full transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali ke Lapak</span>
              </button>

              <div className="flex items-center gap-2 text-xs text-txt-dark/55 font-mono">
                <span>Lapak</span>
                <span>/</span>
                <span>{selectedProduct.category}</span>
                <span>/</span>
                <span className="text-gov-green font-bold truncate max-w-[150px]">{selectedProduct.name}</span>
              </div>
            </div>

            {/* Split row content exactly matching Image 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Master huge photo gallery with premium zoom curves */}
              <div className="lg:col-span-7 bg-white rounded-3xl p-3 border border-gov-green/5 shadow-2xs select-none">
                <div className="rounded-2xl overflow-hidden aspect-video relative bg-bg-alt h-[320px] md:h-[420px] lg:h-[460px] w-full">
                  <img
                    src={selectedProduct.imageUrl}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {/* Floating badge for categories */}
                  <span className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md text-white font-mono text-[9px] px-3 py-1.5 rounded uppercase font-bold tracking-widest">
                    {selectedProduct.category}
                  </span>
                </div>
              </div>

              {/* Right Column: Sidebar box with sales metrics & buttons */}
              <div className="lg:col-span-5 bg-white rounded-3xl p-6 md:p-8 border border-gov-green/5 shadow-sm space-y-6">
                
                {/* 5.1 Kategori / Tipe and Availability Badge row */}
                <div className="flex items-center justify-between gap-4">
                  <span className="bg-gov-green/15 text-gov-green text-[10px] font-mono tracking-widest font-black uppercase px-3 py-1.5 rounded-lg">
                    {selectedProduct.category}
                  </span>
                  
                  <span className={`inline-flex items-center gap-1 text-xs font-mono font-bold ${
                    selectedProduct.isAvailable ? "text-emerald-600" : "text-gray-500"
                  }`}>
                    <span className={`w-2 h-2 rounded-full ${selectedProduct.isAvailable ? "bg-emerald-600" : "bg-gray-500"}`} />
                    <span>{selectedProduct.isAvailable ? "Tersedia" : "Sedang Kosong"}</span>
                  </span>
                </div>

                {/* Name */}
                <h1 className="font-serif text-2xl md:text-3xl font-black text-gov-green leading-snug">
                  {selectedProduct.name}
                </h1>

                {/* Star rating panel with figma style matching */}
                <div className="flex flex-wrap items-center gap-3 text-xs md:text-sm text-txt-dark/70 font-sans bg-bg-alt/50 p-3 rounded-2xl border border-gov-green/5">
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-amber-500 text-amber-400" />
                    ))}
                  </div>
                  <strong className="text-txt-dark">{selectedProduct.rating}</strong>
                  <span className="text-txt-dark/40">|</span>
                  <span>{selectedProduct.reviewsCount} terjual</span>
                  <span className="text-txt-dark/40">|</span>
                  <span className="text-[11px] font-mono font-bold text-gov-green uppercase">BINAAN DESA</span>
                </div>

                {/* Price and Unit selling information */}
                <div className="space-y-1">
                  <span className="block text-[10px] font-mono tracking-widest text-[#00a86b] font-black uppercase">HARGA / SATUAN JUAL</span>
                  <div className="flex items-baseline gap-2">
                    <p className="font-serif text-3xl font-extrabold text-gov-green">
                      {formatIDR(selectedProduct.price)}
                    </p>
                    <p className="text-sm text-txt-dark/60 font-sans font-medium">
                      / {selectedProduct.unit}
                    </p>
                  </div>
                </div>

                {/* 5.5 WhatsApp Checkout Button named "pesan sekarang" */}
                <div className="space-y-4 pt-4 border-t border-gov-green/5">
                  <button
                    onClick={() => handleWhatsAppCheckout(selectedProduct)}
                    disabled={!selectedProduct.isAvailable}
                    className={`w-full py-4 rounded-2xl font-serif font-black text-sm md:text-base tracking-wide flex items-center justify-center gap-2.5 transition-all duration-300 shadow-sm cursor-pointer ${
                      selectedProduct.isAvailable
                        ? "bg-[#00B67A] hover:bg-[#009b67] text-white hover:scale-[1.01]"
                        : "bg-gray-200 text-gray-400 cursor-not-allowed"
                    }`}
                  >
                    <MessageSquare className="w-5 h-5 fill-white text-emerald-100 shrink-0" />
                    <span>Pesan Sekarang</span>
                  </button>
                  
                  {!selectedProduct.isAvailable && (
                    <div className="p-3 bg-rose-50 text-rose-700 text-[11px] rounded-xl flex items-start gap-1.5 font-sans">
                      <Info className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                      <span>Produk ini sedang kosong. Silakan berkunjung esok hari atau klik menu &quot;Hubungi Pelapak&quot; untuk pre-order manual.</span>
                    </div>
                  )}
                </div>

                {/* 5.6 Social Share Button bar */}
                <div className="pt-4 border-t border-gov-green/5 space-y-3">
                  <div className="flex items-center justify-between text-xs bg-bg-alt/45 p-3 rounded-2xl">
                    <button 
                      onClick={() => triggerShareAction(selectedProduct, "copy")}
                      className="text-gov-green font-bold hover:text-gov-green-hover flex items-center gap-1.5"
                    >
                      <Share2 className="w-4 h-4" />
                      <span>Bagikan</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => triggerShareAction(selectedProduct, "wa")}
                        className="w-8 h-8 rounded-full bg-emerald-100 hover:bg-emerald-200 text-emerald-700 flex items-center justify-center transition-transform hover:scale-105"
                        title="Bagikan ke WhatsApp"
                      >
                        <MessageSquare className="w-4 h-4 fill-emerald-700 text-emerald-100" />
                      </button>
                      <button 
                        onClick={() => triggerShareAction(selectedProduct, "fb")}
                        className="w-8 h-8 rounded-full bg-blue-100 hover:bg-blue-200 text-blue-700 flex items-center justify-center transition-transform hover:scale-105"
                        title="Bagikan ke Facebook"
                      >
                        <Facebook className="w-4 h-4 fill-blue-700 text-blue-100" />
                      </button>
                      <button 
                        onClick={() => triggerShareAction(selectedProduct, "tw")}
                        className="w-8 h-8 rounded-full bg-sky-100 hover:bg-sky-200 text-sky-700 flex items-center justify-center transition-transform hover:scale-105"
                        title="Bagikan ke Twitter"
                      >
                        <Twitter className="w-4 h-4 fill-sky-700 text-sky-100" />
                      </button>
                      <button 
                        onClick={() => triggerShareAction(selectedProduct, "copy")}
                        className="w-8 h-8 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-800 flex items-center justify-center transition-transform hover:scale-105"
                        title="Salin Tautan"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

              </div>

            </div>

            {/* Bottom Panels Layout (Description and Seller Info) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Product description block */}
              <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-gov-green/5 shadow-3xs space-y-4">
                <h3 className="font-serif font-black text-lg text-gov-green pb-2 border-b border-gov-green/5 flex items-center gap-2">
                  <Tag className="w-4 h-4 text-amber-500" />
                  <span>Deskripsi Produk</span>
                </h3>
                <p className="text-xs md:text-sm text-txt-dark/85 leading-relaxed font-sans whitespace-pre-wrap">
                  {selectedProduct.description}
                </p>
              </div>

              {/* Information about the Pelapak/Seller (Informasi Pelapak) */}
              <div className="lg:col-span-5 bg-white rounded-3xl p-6 md:p-8 border border-gov-green/5 shadow-3xs space-y-4">
                <h3 className="font-serif font-black text-lg text-gov-green pb-2 border-b border-gov-green/5 flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-amber-500" />
                  <span>Informasi Pelapak</span>
                </h3>
                
                <div className="flex items-center gap-4 py-2">
                  <img
                    src={selectedProduct.sellerPhoto || "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=facearea&facepad=2&w=150&h=150&q=80"}
                    alt={selectedProduct.seller}
                    className="w-14 h-14 rounded-full object-cover border-2 border-gov-green/10"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-serif font-extrabold text-base text-gov-green">{selectedProduct.seller}</h4>
                    <span className="text-[10px] font-mono bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded font-black uppercase">MITRA TERVERIFIKASI</span>
                  </div>
                </div>

                <p className="text-xs text-txt-dark/75 leading-relaxed bg-bg-alt/45 p-3 rounded-2xl border border-gov-green/5">
                  {selectedProduct.sellerBio || "Pelaku Usaha Mikro, Kecil, dan Menengah (UMKM) binaan organisasi kedaulatan warga Pemerintah Desa Sidomulyo."}
                </p>

                <div className="space-y-2.5 pt-2 text-xs font-sans">
                  <div className="flex items-center gap-2 text-txt-dark/75">
                    <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>Kecamatan Belitang, OKU Timur, Sumatera Selatan</span>
                  </div>
                  <div className="flex items-center gap-2 text-txt-dark/75">
                    <Phone className="w-4 h-4 text-gov-green shrink-0" />
                    <span>WhatsApp: +{selectedProduct.contactNumber}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Rekomendasi Produk Lainnya (Produk Lainnya) */}
            <div className="space-y-6 pt-6 text-left">
              <div className="flex items-center gap-2 pb-2 border-b border-gov-green/5">
                <TrendingUp className="w-5 h-5 text-amber-500" />
                <h3 className="font-serif font-black text-lg md:text-xl text-gov-green">
                  Rekomendasi Lainnya untuk Anda
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {merchantOtherProducts.slice(0, 3).map((prod) => (
                  <div
                    key={prod.id}
                    onClick={() => {
                      setSelectedProduct(prod);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="bg-white border border-gov-green/5 rounded-2xl overflow-hidden shadow-3xs hover:shadow-2xs cursor-pointer group flex flex-col justify-between transition-all"
                  >
                    <div className="relative h-40 bg-bg-alt shrink-0 select-none">
                      <img
                        src={prod.imageUrl}
                        alt={prod.name}
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute bottom-2 left-2 bg-gov-green/90 text-white text-[10px] px-2 py-0.5 rounded font-serif font-bold">
                        {formatIDR(prod.price)}
                      </span>
                    </div>

                    <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                      <div className="space-y-1">
                        <span className="block text-[9px] font-mono uppercase tracking-wider text-txt-dark/40">{prod.category}</span>
                        <h4 className="font-serif font-bold text-xs md:text-sm text-txt-dark group-hover:text-gov-green transition-colors leading-snug line-clamp-2">
                          {prod.name}
                        </h4>
                      </div>
                      <span className="block text-[11px] text-txt-dark/50 truncate">Pelapak: {prod.seller}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
      
    </div>
  );
}
