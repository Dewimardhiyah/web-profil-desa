import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Users, 
  Home, 
  MapPin, 
  Heart, 
  Briefcase, 
  GraduationCap, 
  Map, 
  Navigation,
  School, 
  Building, 
  Activity, 
  Compass, 
  Info,
  Calendar,
  Layers,
  Sprout,
  Baby,
  Stethoscope,
  BookOpen,
  ArrowRight
} from "lucide-react";
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend 
} from "recharts";

type TabType = "kependudukan" | "sosial-ekonomi" | "sarana-prasarana";

export default function MonografiSection() {
  const [activeTab, setActiveTab] = useState<TabType>("kependudukan");

  // Recharts custom colors for visual excellence
  const COLORS_PRIMARY = ["#006A4E", "#00B67A", "#E5A93C", "#3C82E5", "#E54F3C", "#A23CE5", "#7D9D94"];

  // Custom tooltips styling
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#1A1A1A] text-ivory text-xs px-3 py-2 rounded-xl border border-white/10 shadow-lg font-mono">
          <p className="font-semibold">{payload[0].name || payload[0].payload.name || payload[0].payload.group || payload[0].payload.dusun}</p>
          <p className="opacity-80 pt-0.5">{payload[0].value} {payload[0].payload.unit || "Jiwa / KK"}</p>
        </div>
      );
    }
    return null;
  };

  // Custom Bar Chart tooltip for Dusun
  const CustomBarTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white text-txt-dark text-xs p-3.5 rounded-2xl border border-gov-green/10 shadow-xl font-sans">
          <p className="font-serif font-bold text-gov-green">{data.dusun}</p>
          <p className="text-[10px] text-txt-dark/60 font-mono pt-1">Jumlah Penduduk: <span className="font-bold text-txt-dark">{data.value} jiwa</span></p>
        </div>
      );
    }
    return null;
  };

  // -----------------------------------------------------
  // TAB DATA 1: KEPENDUDUKAN
  // -----------------------------------------------------
  const genderData = [
    { name: "Laki-laki", value: 1423, percent: "50.0%", unit: "Jiwa" },
    { name: "Perempuan", value: 1424, percent: "50.0%", unit: "Jiwa" }
  ];

  const religionData = [
    { name: "Islam", value: 2701, percent: "94.9%", unit: "Jiwa" },
    { name: "Kristen", value: 97, percent: "3.4%", unit: "Jiwa" },
    { name: "Katholik", value: 37, percent: "1.3%", unit: "Jiwa" },
    { name: "Hindu", value: 12, percent: "0.4%", unit: "Jiwa" }
  ];

  const ageData = [
    { group: "0-14 thn", value: 612, percent: "21.5%", color: "#006A4E", unit: "Jiwa" },
    { group: "15-29 thn", value: 743, percent: "26.1%", color: "#00B67A", unit: "Jiwa" },
    { group: "30-44 thn", value: 689, percent: "24.2%", color: "#E5A93C", unit: "Jiwa" },
    { group: "45-59 thn", value: 512, percent: "18.0%", color: "#3C82E5", unit: "Jiwa" },
    { group: "60+ thn", value: 291, percent: "10.2%", color: "#E54F3C", unit: "Jiwa" }
  ];

  // -----------------------------------------------------
  // TAB DATA 2: SOSIAL EKONOMI
  // -----------------------------------------------------
  const jobData = [
    { name: "Petani", value: 1110, percent: "39%", unit: "Jiwa" },
    { name: "Buruh Tani", value: 427, percent: "15%", unit: "Jiwa" },
    { name: "Wiraswasta", value: 370, percent: "13%", unit: "Jiwa" },
    { name: "Ibu Rumah Tangga", value: 370, percent: "13%", unit: "Jiwa" },
    { name: "Buruh Swasta", value: 256, percent: "9%", unit: "Jiwa" },
    { name: "PNS/TNI/Polri", value: 199, percent: "7%", unit: "Jiwa" },
    { name: "Lainnya", value: 115, percent: "4%", unit: "Jiwa" }
  ];

  const educationData = [
    { name: "Tidak/Belum Sekolah", value: 683, percent: "24%", unit: "Jiwa" },
    { name: "SD/MI", value: 541, percent: "19%", unit: "Jiwa" },
    { name: "SMP/MTs", value: 313, percent: "11%", unit: "Jiwa" },
    { name: "SMA/SMK/MA", value: 740, percent: "26%", unit: "Jiwa" },
    { name: "D1-D3", value: 199, percent: "7%", unit: "Jiwa" },
    { name: "S1/S2/S3", value: 371, percent: "13%", unit: "Jiwa" }
  ];

  const dusunData = [
    { dusun: "Dusun Krajan", value: 700, fill: "#006A4E" },
    { dusun: "Dusun Wetan", value: 584, fill: "#00B67A" },
    { dusun: "Dusun Kulon", value: 620, fill: "#E5A93C" },
    { dusun: "Dusun Tengah", value: 530, fill: "#3C82E5" },
    { dusun: "Dusun Lor", value: 413, fill: "#E54F3C" }
  ];

  const medicalStaff = [
    { role: "Bidan", count: 3, desc: "Bidan Desa", color: "bg-teal-50 text-teal-700" },
    { role: "Perawat", count: 2, desc: "Tenaga Kesehatan Pembantu", color: "bg-blue-50 text-blue-700" },
    { role: "Kader Posyandu", count: 25, desc: "Kader Aktif PKK Dusun", color: "bg-amber-50 text-amber-700" },
    { role: "Dokter (Kunjungan)", count: 1, desc: "Dokter Puskesmas Mingguan", color: "bg-rose-50 text-rose-700" }
  ];

  // -----------------------------------------------------
  // TAB DATA 3: SARANA PRASARANA
  // -----------------------------------------------------
  const landsData = [
    { label: "Luas Wilayah Total", value: "4,28 km²", desc: "428 Hektar Administratif", emoji: "🗺️" },
    { label: "Lahan Pertanian", value: "312 ha", desc: "Sawah Irigasi & Tadah Hujan", emoji: "🌾" },
    { label: "Lahan Pemukiman", value: "86 ha", desc: "Kawasan Hunian Warga", emoji: "🏡" },
    { label: "Hutan & Perkebunan", value: "30 ha", desc: "Kawasan Hijau Sempadan", emoji: "🌳" }
  ];

  const assetsList = [
    { name: "TK / PAUD", count: 3, icon: School },
    { name: "SD / MI", count: 2, icon: School },
    { name: "SMP / MTs", count: 1, icon: School },
    { name: "Masjid / Mushola", count: 12, icon: Building },
    { name: "Posyandu", count: 5, icon: Heart },
    { name: "Polindes", count: 1, icon: Activity },
    { name: "Jalan Desa (km)", count: 18, icon: Navigation },
    { name: "Kantor Desa", count: 1, icon: Building },
    { name: "Balai Desa", count: 1, icon: Home },
    { name: "Lapangan Olahraga", count: 2, icon: Compass }
  ];

  const educationFacilities = [
    { name: "TK/PAUD", value: 3, percent: "50%" },
    { name: "SD/MI", value: 2, percent: "33%" },
    { name: "SMP/MTs", value: 1, percent: "17%" }
  ];

  const healthFacilities = [
    { name: "Posyandu", value: 5, percent: "71%" },
    { name: "Polindes", value: 1, percent: "14%" },
    { name: "Poskesdes", value: 1, percent: "14%" }
  ];

  return (
    <div id="monografi-page-root" className="bg-bg-alt/30 pb-24 text-left">
      {/* 1. SECTION BANNER & BREADCRUMBS */}
      <div id="monografi-hero-header" className="bg-gov-green text-ivory pt-12 pb-24 px-4 md:px-8 relative overflow-hidden text-center md:text-left">
        <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none bg-[radial-gradient(#FFF_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="max-w-[1440px] mx-auto space-y-4 relative z-10">
          <div className="flex items-center justify-center md:justify-start gap-2 text-xs md:text-sm text-ivory/70 font-mono">
            <span>Beranda</span>
            <span>&gt;</span>
            <span className="text-amber-400 font-semibold">Monografi Desa</span>
          </div>
          <h1 className="font-serif text-3xl md:text-5xl font-extrabold tracking-tight leading-tight text-white mb-2">
            Data Monografi Desa
          </h1>
          <p className="text-sm md:text-base text-ivory/80 max-w-2xl font-light">
            Statistik dan profil lengkap kependudukan, sosial ekonomi, serta sarana prasarana Desa Sidomulyo
          </p>
        </div>
      </div>

      {/* 2. OVERLAPPING MAIN KARYAWAN STATS CARDS BAR (Image 1) */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 mt-[-36px] relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {[
            { label: "Total Penduduk", value: "2.847 Jiwa", icon: Users, bg: "bg-[#00533D]" },
            { label: "Kepala Keluarga", value: "763 KK", icon: Home, bg: "bg-[#005F46]" },
            { label: "Luas Wilayah", value: "4,28 km²", icon: MapPin, bg: "bg-[#006E51]" },
            { label: "Tenaga Kesehatan", value: "8 Orang", icon: Heart, bg: "bg-[#007C5C]" }
          ].map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div 
                key={idx}
                className={`${item.bg} text-white rounded-2xl p-5 shadow-md flex items-center gap-4 border border-white/5`}
              >
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <IconComponent className="w-5 h-5 text-amber-300" />
                </div>
                <div>
                  <span className="block text-[11px] font-mono tracking-wider uppercase text-white/70 leading-none">
                    {item.label}
                  </span>
                  <span className="block font-serif text-xl md:text-2xl font-bold pt-1 text-white">
                    {item.value}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. MULTI-TAB SELECTION BUTTONS BAR */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 mt-12 mb-10">
        <div className="flex flex-wrap items-center gap-3">
          {[
            { id: "kependudukan", label: "Kependudukan", icon: Users },
            { id: "sosial-ekonomi", label: "Sosial Ekonomi", icon: Briefcase },
            { id: "sarana-prasarana", label: "Sarana Prasarana", icon: Layers }
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-serif font-bold text-sm tracking-wide transition-all duration-300 shadow-xs border ${
                  isSelected 
                    ? "bg-gov-green text-ivory border-gov-green" 
                    : "bg-white text-gov-green border-gov-green/20 hover:bg-gov-green-light"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. DYNAMIC VIEW CARDS */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        <AnimatePresence mode="wait">
          {/* TAB 1: KEPENDUDUKAN LAYOUT */}
          {activeTab === "kependudukan" && (
            <motion.div
              key="kependudukan-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="space-y-8"
            >
              {/* Row 1: Gender Distribution & Religions */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* 1.1 Distribusi Jenis Kelamin */}
                <div className="bg-white rounded-3xl p-6 md:p-8 border border-gov-green/5 shadow-sm space-y-6">
                  <div className="space-y-1">
                    <h3 className="font-serif text-lg md:text-xl font-bold text-gov-green">Distribusi Jenis Kelamin</h3>
                    <p className="text-xs text-txt-dark/50 font-sans">Total 2.847 jiwa terdaftar secara mufakat</p>
                  </div>

                  {/* Pie Chart Component */}
                  <div className="h-[210px] w-full flex items-center justify-center relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={genderData}
                          cx="50%"
                          cy="50%"
                          innerRadius={0}
                          outerRadius={90}
                          paddingAngle={0}
                          dataKey="value"
                        >
                          <Cell fill="#006A4E" />
                          <Cell fill="#05B874" />
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="flex gap-16 text-white font-mono text-sm font-bold">
                        <span>50%</span>
                        <span>50%</span>
                      </div>
                    </div>
                  </div>

                  {/* Legends */}
                  <div className="flex items-center justify-center gap-6 text-xs font-mono">
                    <div className="flex items-center gap-1.5 font-bold text-[#006A4E]">
                      <span className="w-3 h-3 rounded-xs bg-[#006A4E]" />
                      <span>Laki-laki</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-bold text-[#05B874]">
                      <span className="w-3 h-3 rounded-xs bg-[#05B874]" />
                      <span>Perempuan</span>
                    </div>
                  </div>

                  {/* Gender Count Info Cards */}
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="bg-bg-alt/75 rounded-2xl p-4 flex items-center justify-between border border-gov-green/5">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#006A4E]" />
                        <span className="text-xs font-sans text-txt-dark/65">Laki-laki</span>
                      </div>
                      <span className="font-mono text-sm font-extrabold text-[#006A4E]">1.423 <span className="text-[10px] font-normal text-txt-dark/50">50.0%</span></span>
                    </div>

                    <div className="bg-bg-alt/75 rounded-2xl p-4 flex items-center justify-between border border-gov-green/5">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#05B874]" />
                        <span className="text-xs font-sans text-txt-dark/65">Perempuan</span>
                      </div>
                      <span className="font-mono text-sm font-extrabold text-[#05B874]">1.424 <span className="text-[10px] font-normal text-txt-dark/50">50.0%</span></span>
                    </div>
                  </div>
                </div>

                {/* 1.2 Distribusi Berdasarkan Agama */}
                <div className="bg-white rounded-3xl p-6 md:p-8 border border-gov-green/5 shadow-sm space-y-6">
                  <div className="space-y-1">
                    <h3 className="font-serif text-lg md:text-xl font-bold text-gov-green">Distribusi Berdasarkan Agama</h3>
                    <p className="text-xs text-txt-dark/50 font-sans">Keberagaman kepercayaan masyarakat yang harmonis</p>
                  </div>

                  {/* Pie Chart Component */}
                  <div className="h-[210px] w-full flex items-center justify-center relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={religionData}
                          cx="50%"
                          cy="50%"
                          innerRadius={0}
                          outerRadius={90}
                          paddingAngle={0}
                          dataKey="value"
                        >
                          {religionData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS_PRIMARY[index % COLORS_PRIMARY.length]} />
                          ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute top-12 left-26 md:left-36 pointer-events-none">
                      <span className="text-white text-xs font-extrabold font-mono bg-black/30 px-2 py-0.5 rounded-full">95%</span>
                    </div>
                  </div>

                  {/* Legends */}
                  <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono">
                    {religionData.map((rel, idx) => (
                      <div key={rel.name} className="flex items-center gap-1.5 text-txt-dark/80">
                        <span className="w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: COLORS_PRIMARY[idx] }} />
                        <span>{rel.name}</span>
                      </div>
                    ))}
                  </div>

                  {/* Grid layout percentage details */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    {religionData.map((item, index) => (
                      <div key={item.name} className="bg-bg-alt/50 rounded-xl px-4 py-2.5 flex items-center justify-between border border-gov-green/5">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS_PRIMARY[index] }} />
                          <span className="text-xs font-sans text-txt-dark/70">{item.name}</span>
                        </div>
                        <span className="font-mono text-xs font-bold text-txt-dark">{item.percent}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Row 2: Age Distribution (Image 3) */}
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-gov-green/5 shadow-sm space-y-8">
                <div className="space-y-1">
                  <h3 className="font-serif text-lg md:text-xl font-bold text-gov-green">Distribusi Berdasarkan Kelompok Usia</h3>
                  <p className="text-xs text-txt-dark/50 font-sans">Struktur umur penduduk Desa Sidomulyo secara menyeluruh</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Left Column: Pie chart representation */}
                  <div className="lg:col-span-5 h-[260px] w-full flex items-center justify-center relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={ageData}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={95}
                          paddingAngle={3}
                          dataKey="value"
                          nameKey="group"
                        >
                          {ageData.map((item, idx) => (
                            <Cell key={`cell-${idx}`} fill={item.color} />
                          ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-2xl font-serif font-black text-gov-green/35">2025</span>
                    </div>
                  </div>

                  {/* Right Column: Sleek Progress bars matching design */}
                  <div className="lg:col-span-7 space-y-4">
                    {ageData.map((item) => (
                      <div key={item.group} className="space-y-1 text-left">
                        <div className="flex justify-between items-center text-xs">
                          <div className="flex items-center gap-2 text-txt-dark/80 font-medium">
                            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                            <span>{item.group}</span>
                          </div>
                          <span className="font-mono text-txt-dark/95 font-bold">
                            {item.value} jiwa <span className="text-txt-dark/55">({item.percent})</span>
                          </span>
                        </div>
                        <div className="w-full bg-bg-alt rounded-full h-2.5 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: item.percent }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: item.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Legend footer Row for Age distribution */}
                <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-mono text-txt-dark/60 border-t border-gov-green/5 pt-6">
                  {ageData.map((item) => (
                    <div key={item.group} className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-xs" style={{ backgroundColor: item.color }} />
                      <span>{item.group}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: SOSIAL EKONOMI LAYOUT */}
          {activeTab === "sosial-ekonomi" && (
            <motion.div
              key="sosial-ekonomi-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="space-y-8"
            >
              {/* Row 1: Jobs and Education (Clean layout side by side) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* 2.1 Pekerjaan Utama */}
                <div className="bg-white rounded-3xl p-6 md:p-8 border border-gov-green/5 shadow-sm space-y-6">
                  <div className="space-y-1">
                    <h3 className="font-serif text-lg md:text-xl font-bold text-gov-green">Distribusi Berdasarkan Pekerjaan</h3>
                    <p className="text-xs text-txt-dark/50 font-sans">Profil mata pencaharian warga utama</p>
                  </div>

                  <div className="h-[210px] w-full flex items-center justify-center relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={jobData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={90}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          {jobData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS_PRIMARY[index % COLORS_PRIMARY.length]} />
                          ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute top-[82px] left-28 md:left-42 pointer-events-none">
                      <span className="text-white text-[11px] font-black font-mono bg-gov-green px-2 py-0.5 rounded-full">39%</span>
                    </div>
                  </div>

                  {/* Custom List of Legends */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono text-txt-dark/80 pt-2">
                    {jobData.map((job, idx) => (
                      <div key={job.name} className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS_PRIMARY[idx % COLORS_PRIMARY.length] }} />
                        <span className="truncate">{job.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2.2 Pendidikan Akhir */}
                <div className="bg-white rounded-3xl p-6 md:p-8 border border-gov-green/5 shadow-sm space-y-6">
                  <div className="space-y-1">
                    <h3 className="font-serif text-lg md:text-xl font-bold text-gov-green">Distribusi Berdasarkan Pendidikan</h3>
                    <p className="text-xs text-txt-dark/50 font-sans">Tingkat pendidikan terakhir penduduk terdata</p>
                  </div>

                  <div className="h-[210px] w-full flex items-center justify-center relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={educationData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={90}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          {educationData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS_PRIMARY[(index + 1) % COLORS_PRIMARY.length]} />
                          ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute top-[82px] left-28 md:left-42 pointer-events-none">
                      <span className="text-white text-[11px] font-black font-mono bg-[#E5A93C] px-2 py-0.5 rounded-full">26%</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono text-txt-dark/80 pt-2">
                    {educationData.map((edu, idx) => (
                      <div key={edu.name} className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS_PRIMARY[(idx + 1) % COLORS_PRIMARY.length] }} />
                        <span className="truncate text-[11px]">{edu.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Row 2: Population by Region (Dusun) Bar Chart Layout (Image 5) */}
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-gov-green/5 shadow-sm space-y-8">
                <div className="space-y-1">
                  <h3 className="font-serif text-lg md:text-xl font-bold text-gov-green">Distribusi Penduduk Berdasarkan Dusun</h3>
                  <p className="text-xs text-txt-dark/50 font-sans">Persebaran penduduk di 5 dusun wilayah kekuasaan administrasi desa</p>
                </div>

                {/* Bar Chart Container */}
                <div className="h-[340px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={dusunData}
                      margin={{ top: 15, right: 10, left: -20, bottom: 5 }}
                    >
                      <XAxis dataKey="dusun" stroke="#1A1A1A" fontSize={11} tickLine={false} axisLine={true} />
                      <YAxis stroke="#1A1A1A" fontSize={11} tickLine={false} axisLine={true} domain={[0, 800]} />
                      <Tooltip content={<CustomBarTooltip />} cursor={{ fill: '#EBF7F3', opacity: 0.5 }} />
                      <Bar 
                        dataKey="value" 
                        radius={[8, 8, 0, 0]} 
                        maxBarSize={50}
                      >
                        {dusunData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Row 3: Health Worker Details (Image 5 bottom) */}
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-gov-green/5 shadow-sm space-y-6">
                <div className="space-y-1">
                  <h3 className="font-serif text-lg md:text-xl font-bold text-gov-green">Jumlah Tenaga Kesehatan</h3>
                  <p className="text-xs text-txt-dark/50 font-sans">Sumber daya pendukung kesehatan yang siaga di desa kita</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {medicalStaff.map((staff, index) => {
                    return (
                      <div 
                        key={index}
                        className="bg-bg-alt rounded-2.5xl p-6 border border-gov-green/5 space-y-4 shadow-3xs flex flex-col justify-between"
                      >
                        <div className="flex justify-between items-center">
                          <span className={`${staff.color} text-xs font-semibold px-3 py-1 rounded-full font-mono`}>
                            Aktif
                          </span>
                          <span className="text-gov-green text-3xl font-mono font-black opacity-10">0{index + 1}</span>
                        </div>
                        
                        <div className="space-y-1">
                          <span className="block text-4xl font-serif font-black text-gov-green">
                            {staff.count} <span className="text-xs font-sans font-semibold text-txt-dark/50">Orang</span>
                          </span>
                          <h4 className="font-serif font-bold text-sm text-txt-dark pt-1">{staff.role}</h4>
                          <p className="text-[11px] text-txt-dark/60 font-sans">{staff.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: SARANA PRASARANA LAYOUT */}
          {activeTab === "sarana-prasarana" && (
            <motion.div
              key="sarana-prasarana-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="space-y-8"
            >
              {/* 3.1 Luas Wilayah Grid (Image 6 top) */}
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-gov-green/5 shadow-sm space-y-6">
                <div className="space-y-1">
                  <h3 className="font-serif text-lg md:text-xl font-bold text-gov-green">Informasi Geografis & Luas Wilayah</h3>
                  <p className="text-xs text-txt-dark/50 font-sans">Pembagian sebaran lahan utama di Desa Sidomulyo</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {landsData.map((land, idx) => (
                    <div 
                      key={idx}
                      className="bg-bg-alt/70 hover:bg-white border hover:border-gov-green/20 rounded-2xl p-5 shadow-3xs transition-all duration-300 flex items-center gap-4"
                    >
                      <span className="text-3xl shrink-0">{land.emoji}</span>
                      <div className="text-left space-y-0.5">
                        <span className="block text-[10px] font-mono text-txt-dark/45 font-bold uppercase tracking-wider">{land.label}</span>
                        <span className="block font-serif text-lg font-black text-gov-green">{land.value}</span>
                        <span className="block text-[11px] text-txt-dark/60 font-sans">{land.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3.2 Facilities Grid Cards (Image 6 & 7 middle) */}
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-gov-green/5 shadow-sm space-y-6">
                <div className="space-y-1">
                  <h3 className="font-serif text-lg md:text-xl font-bold text-gov-green">Fasilitas & Infrastruktur Desa</h3>
                  <p className="text-xs text-txt-dark/50 font-sans">Inventaris gedung, sarana sosial, dan fasilitas pelayanan masyarakat</p>
                </div>

                {/* 10 columns/grid items */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                  {assetsList.map((asset, index) => {
                    const AssetIcon = asset.icon;
                    return (
                      <div 
                        key={index}
                        className="bg-bg-alt/50 border border-gov-green/5 hover:border-gov-green/15 rounded-2xl p-4.5 text-center flex flex-col items-center justify-center space-y-2.5 transition-colors group"
                      >
                        <div className="w-10 h-10 rounded-full bg-gov-green/10 flex items-center justify-center group-hover:bg-gov-green text-gov-green group-hover:text-ivory transition-colors">
                          <AssetIcon className="w-5 h-5" />
                        </div>
                        <div className="space-y-0.5">
                          <span className="block font-mono text-2xl font-black text-gov-green">
                            {asset.count}
                          </span>
                          <span className="block text-[11px] font-medium text-txt-dark/85">
                            {asset.name}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 3.3 Comparative Pie Charts (Image 7 bottom) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* 3.3.1 Sarana Pendidikan Pie chart */}
                <div className="bg-white rounded-3xl p-6 md:p-8 border border-gov-green/5 shadow-sm space-y-6">
                  <div className="space-y-1">
                    <h3 className="font-serif text-lg md:text-xl font-bold text-gov-green">Sarana Pendidikan</h3>
                    <p className="text-xs text-[10px] font-sans text-txt-dark/50">Fasilitas keguruan yang tersedia di desa</p>
                  </div>

                  <div className="h-[210px] w-full flex items-center justify-center relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={educationFacilities}
                          cx="50%"
                          cy="50%"
                          innerRadius={0}
                          outerRadius={90}
                          paddingAngle={0}
                          dataKey="value"
                        >
                          <Cell fill="#006A4E" />
                          <Cell fill="#00B67A" />
                          <Cell fill="#E5A93C" />
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute top-10 left-32 md:left-42 pointer-events-none">
                      <span className="text-white text-[11px] font-black font-mono bg-black/40 px-2 py-0.5 rounded-full">50%</span>
                    </div>
                  </div>

                  {/* Legends */}
                  <div className="flex items-center justify-center gap-4 text-xs font-mono">
                    <div className="flex items-center gap-1.5 text-[#006A4E] font-bold">
                      <span className="w-3 h-3 bg-[#006A4E]" />
                      <span>TK/PAUD (50%)</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#00B67A] font-bold">
                      <span className="w-3 h-3 bg-[#00B67A]" />
                      <span>SD/MI (33%)</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#E5A93C] font-bold">
                      <span className="w-3 h-3 bg-[#E5A93C]" />
                      <span>SMP/MTs (17%)</span>
                    </div>
                  </div>
                </div>

                {/* 3.3.2 Prasarana Kesehatan Pie chart */}
                <div className="bg-white rounded-3xl p-6 md:p-8 border border-gov-green/5 shadow-sm space-y-6">
                  <div className="space-y-1">
                    <h3 className="font-serif text-lg md:text-xl font-bold text-gov-green">Prasarana Kesehatan</h3>
                    <p className="text-xs text-[10px] font-sans text-txt-dark/50">Layanan unit penjamin kesehatan utama warga</p>
                  </div>

                  <div className="h-[210px] w-full flex items-center justify-center relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={healthFacilities}
                          cx="50%"
                          cy="50%"
                          innerRadius={0}
                          outerRadius={90}
                          paddingAngle={0}
                          dataKey="value"
                        >
                          <Cell fill="#006A4E" />
                          <Cell fill="#00B67A" />
                          <Cell fill="#E5A93C" />
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute top-10 left-32 md:left-42 pointer-events-none">
                      <span className="text-white text-[11px] font-black font-mono bg-black/40 px-2 py-0.5 rounded-full">71%</span>
                    </div>
                    <div className="absolute top-36 left-48 pointer-events-none bg-black/90 text-ivory text-[10px] px-2 py-1.5 rounded border border-white/20 shadow font-mono flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E5A93C]" />
                      <span>Poskesdes: 1</span>
                    </div>
                  </div>

                  {/* Legends */}
                  <div className="flex items-center justify-center gap-4 text-xs font-mono">
                    <div className="flex items-center gap-1.5 text-[#006A4E] font-bold">
                      <span className="w-3 h-3 bg-[#006A4E]" />
                      <span>Posyandu</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#00B67A] font-bold">
                      <span className="w-3 h-3 bg-[#00B67A]" />
                      <span>Polindes</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#E5A93C] font-bold">
                      <span className="w-3 h-3 bg-[#E5A93C]" />
                      <span>Poskesdes</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
