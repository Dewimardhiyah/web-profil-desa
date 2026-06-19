import { BannerItem, NewsItem, ProductItem, StatItem } from "./types";

// High-quality Indonesian cultural, village life, agriculture and craft photographs
export const BANNER_ITEMS: BannerItem[] = [
  {
    id: "banner-1",
    category: "Budaya",
    title: "Festival Budaya Sidomulyo 2026",
    description: "Perayaan HUT Desa ke-88 diisi dengan pameran seni budaya, perlombaan tradisional, dan pentas seni yang melibatkan seluruh lapisan masyarakat desa.",
    date: "5 Mei 2026",
    imageUrl: "https://images.unsplash.com/photo-1610123598147-f632aa18b275?auto=format&fit=crop&q=80&w=1600",
    author: "Sekretariat Desa",
    readTime: "5 Menit Baca",
    fullContent: "Festival Budaya Sidomulyo merupakan agenda tahunan terbesar yang diselenggarakan oleh Pemerintah Desa Sidomulyo untuk memperingati hari jadi desa yang ke-88. Pada tahun 2026 ini, tema yang diambil adalah 'Merajut Harmoni, Melestarikan Warisan Pertiwi'. \n\nKegiatan ini berlangsung selama 3 hari berturut-turut, menyajikan berbagai atraksi kebudayaan seperti kirab tumpeng hasil bumi dari tiap rukun tetangga (RT), pertunjukan seni tradisional daerah, pameran kerajinan tangan lokal, hingga pagelaran wayang kulit semalam suntuk oleh dalang kondang setempat.\n\nKepala Desa Sidomulyo, Ahmad Fauzi, S.Sos menegaskan bahwa selain sebagai sarana hiburan rakyat, festival ini juga bertujuan untuk memperkokoh rasa persatuan antarwarga serta memperkenalkan potensi pariwisata kebudayaan desa kepada khalayak luar secara lebih profesional."
  },
  {
    id: "banner-2",
    category: "Pertanian",
    title: "Peresmian Lumbung Pangan Mandiri",
    description: "Mendukung ketahanan pangan daerah melalui optimalisasi lumbung desa modern dan pengelolaan irigasi sawah berbasis teknologi ramah lingkungan.",
    date: "12 Juni 2026",
    imageUrl: "https://images.unsplash.com/photo-1552596880-cd73baab9065?auto=format&fit=crop&q=80&w=1600",
    author: "Kelompok Tani 'Subur Makmur'",
    readTime: "4 Menit Baca",
    fullContent: "Sebagai salah satu desa agraris utama di Kecamatan Belitang, Desa Sidomulyo meresmikan fasilitas Lumbung Pangan Mandiri yang baru. Proyek yang didanai melalui optimalisasi Alokasi Dana Desa (ADD) ini bertujuan meningkatkan nilai tawar hasil panen padi petani lokal.\n\nDengan sistem pengering gabah terpadu dan gudang penyimpanan berventilasi khusus, padi hasil panen dapat disimpan dengan kadar air yang terjaga hingga 6 bulan tanpa merusak kualitas beras. Ini membantu petani menghindari kerugian akibat harga anjlok pada musim panen raya.\n\nSelain itu, sistem irigasi digital juga mulai diujicobakan untuk mengalirkan air secara presisi pada 312 hektar lahan sawah di wilayah selatan desa."
  },
  {
    id: "banner-3",
    category: "Ekonomi",
    title: "Inovasi Canting Digital & Pasar UMKM Sidomulyo",
    description: "Pemberdayaan industri kreatif perajin batik tulis dengan memanfaatkan platform pemasaran online (Lapak Kampung) guna menembus pasar nasional.",
    date: "4 Juni 2026",
    imageUrl: "https://images.unsplash.com/photo-1584905066893-7d5c142ba4e1?auto=format&fit=crop&q=80&w=1600",
    author: "Tim Penggerak PKK",
    readTime: "6 Menit Baca",
    fullContent: "Kerajinan batik tulis bermotif kriya nusantara merupakan warisan tak berwujud yang terus dijaga oleh ibu-ibu di Desa Sidomulyo. Menghadapi era digitalisasi, pemerintah desa menginisiasi program pelatihan pemanfaatan canting elektrik serta pemasaran digital.\n\nMelalui pelatihan ini, efisiensi waktu pembuatan kain batik tulis dapat ditingkatkan hingga 30% tanpa mengurangi nilai estetika dan ketelitian goresan malam. Hasil karya para pengrajin kini dipajang secara apik di galeri fisik desa dan dipromosikan melalui katalog interaktif 'Lapak Kampung' di website resmi.\n\nLangkah ini terbukti meningkatkan pendapatan kelompok pengrajin hingga dua kali lipat pada kuartal pertama tahun ini."
  }
];

export const STAT_ITEMS: StatItem[] = [
  {
    label: "Total Penduduk",
    value: "2.847",
    unit: "Jiwa",
    icon: "Users",
    description: "Jumlah penduduk yang tercatat aktif dalam sistem administrasi kependudukan desa, terdiri dari 1.433 laki-laki dan 1.414 perempuan."
  },
  {
    label: "Kepala Keluarga",
    value: "763",
    unit: "KK",
    icon: "Home",
    description: "Kartu Keluarga terdaftar yang mendiami dusun-dusun di lingkungan kerja pemerintahan Desa Sidomulyo."
  },
  {
    label: "Luas Wilayah",
    value: "4,28",
    unit: "km²",
    icon: "MapPin",
    description: "Wilayah administratif yang terbagi atas kawasan permukiman warga, pekarangan, fasilitas publik, dan lahan hijau produktif."
  },
  {
    label: "Lahan Pertanian",
    value: "312",
    unit: "Hektar",
    icon: "Sprout",
    description: "Sawah irigasi teknis dan non-teknis yang dikelola oleh 5 kelompok tani utama untuk tanaman padi, jagung, dan hortikultura."
  }
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "news-1",
    category: "Pertanian",
    title: "Panen Raya Padi Unggul 2026: Produktivitas Meningkat 18%",
    description: "Desa Sidomulyo berhasil mencapai target produksi padi unggul sebesar 4,2 ton per hektar pada musim tanam 2026, membuktikan keandalan sistem ketahanan lumbung pangan.",
    date: "10 Juni 2026",
    imageUrl: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=800",
    author: "Bapak Suradi (Kelompok Tani 'Subur Makmur')",
    views: 342,
    fullContent: "Desa Sidomulyo berhasil mencapai target produksi padi unggul sebesar 4,2 ton per hektar pada musim tanam 2026. Keberhasilan ini melampaui rekor panen tahun-tahun sebelumnya yang rata-rata berkisar di angka 3,5 ton per hektar.\n\nPemerintah Desa Sidomulyo menginisiasi penanaman padi unggul secara optimal pada sela-sela lahan non-irigasi teknis guna mengantisipasi keterbatasan suplai air. Dengan pendampingan intensif dari Penyuluh Pertanian Lapangan (PPL) dan bantuan pupuk organik hayati dari program lumbung tani, hasil dekomposisi tanah terbukti meningkat pesat.\n\nKepala Desa Bapak Ahmad Fauzi, S.Sos menyatakan apresiasi yang tinggi kepada seluruh anggota Gabungan Kelompok Tani (Gapoktan) atas kerja keras dan kedisiplinan dalam menerapkan kalender tanam modern. Ke depan, desa berencana memperluas area penanaman padi unggul hingga ke petak sawah tadah hujan di perbatasan timur desa agar kesejahteraan lumbung pangan tetap stabil."
  },
  {
    id: "news-2",
    category: "Pemerintahan",
    title: "Musrenbang Desa 2026: Warga Usulkan 47 Program Pembangunan",
    description: "Musyawarah Rencana Pembangunan Desa (Musrenbang) tahun 2026 berlangsung penuh antusias. Sebanyak 47 usulan program pembangunan resmi dihimpun untuk prioritas APBDes.",
    date: "8 Juni 2026",
    imageUrl: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800",
    author: "Ibu Hartati Retnowati (Sekretaris Desa)",
    views: 218,
    fullContent: "Musyawarah Rencana Pembangunan Desa (Musrenbang) Desa Sidomulyo resmi diselenggarakan bertempat di Aula Pertemuan Balai Desa. Acara strategis ini dihadiri oleh jajaran perangkat desa, Badan Permusyawaratan Desa (BPD), perwakilan PKK, Karang Taruna, tokoh agama, hingga tokoh masyarakat.\n\nDalam sidang pleno pimpinan, terkumpul aspirasi sebanyak 47 program usulan pembangunan. Usulan ini dominan berfokus pada tiga pilar utama: peningkatan drainase pembuangan air pemukiman, penguatan permodalan badan usaha milik desa (BUMDes), serta pengadaan inkubasi digital guna meningkatkan kemandirian pemasaran kriya kedaerahan.\n\nSelanjutnya, tim perumus dari unsur keterwakilan kelompok akan mengelompokkan usulan berdasarkan asas kebutuhan mendesak dan ketersediaan anggaran APBDes 2026/2027. Transparansi hasil pemetaan program ini dapat dipantau langsung warga melalui portal digital."
  },
  {
    id: "news-3",
    category: "UMKM",
    title: "Pelatihan Kriya Tradisional: 32 Ibu PKK Raih Sertifikasi",
    description: "Program pelatihan anyaman dan kerajinan tangan yang digelar selama dua minggu sukses menghasilkan 32 pengrajin mumpuni bersertifikat dari anggota Tim Penggerak PKK.",
    date: "4 Juni 2026",
    imageUrl: "https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&q=80&w=800",
    author: "Siti Aminah (Kaur Umum)",
    views: 187,
    fullContent: "Upaya menguatkan perekonomian rumah tangga, Tim Penggerak Pemberdayaan Kesejahteraan Keluarga (TP-PKK) Desa Sidomulyo menyelenggarakan pameran akhir program Pelatihan Kriya Kerajinan Tradisional Berwarna Alami.\n\nPelatihan intensif yang dibuka secara formal oleh dinas perindustrian ini diikuti oleh 32 orang perwakilan dasawisma. Selama kurun waktu 14 hari, seluruh peserta mempelajari teknik pewarnaan ramah lingkungan menggunakan ekstrak serat alam lokal desa untuk menjaga kualitas kriya serta melestarikan keasrian alam.\n\nSeluruh peserta kini resmi memperoleh sertifikat kelayakan usaha kreatif dari asosiasi terintegrasi. Produk hasil latihan juga mulai dipasarkan pada etalase Lapak Kampung demi menembus pasar luar daerah."
  },
  {
    id: "news-4",
    category: "Infrastruktur",
    title: "Pembangunan Drainase Irigasi Sawah Selatan Sepanjang 1.200 Meter",
    description: "Mengantisipasi curah hujan tinggi, Dinas Pekerjaan Umum berkolaborasi melakukan normalisasi saluran irigasi guna mengairi lahan produktif serta mencegah luapan air sawah.",
    date: "1 Juni 2026",
    imageUrl: "https://images.unsplash.com/photo-1501973900375-e1d1301ccd16?auto=format&fit=crop&q=80&w=800",
    author: "Bapak Slamet Riyadi (Sekretaris Desa)",
    views: 294,
    fullContent: "Guna menjamin ketersediaan pasokan air bagi ratusan hektar sawah serta mencegah bahaya erosi tanggul pemukiman, Pemerintah Desa Sidomulyo memulai proyek konstruksi drainase cor beton sepanjang 1.200 meter di wilayah Sawah Selatan.\n\nProyek yang bersumber dari Dana Desa ini melibatkan skema padat karya tunai (PKT) yang menyerap tenaga kerja lokal sebanyak 45 warga. Peningkatan fisik saluran ini dirancang untuk dapat mengalirkan suplai air secara merata hingga ke bagian ujung persawahan tadah hujan.\n\nJajaran pamong desa mengimbau para petani untuk turut menjaga kebersihan drainase baru ini dengan tidak membuang sisa tangkai jerami atau sampah plastik bekas pupuk ke dalam aliran air."
  },
  {
    id: "news-5",
    category: "Kesehatan",
    title: "Posyandu Balita & Lansia: Tanggap Cegah Stunting",
    description: "Pemeriksaan berkala tumbuh kembang balita dan pemberian gizi tambahan yang didatangkan gratis oleh tim penggerak PKK desa sukses melayani ratusan warga.",
    date: "28 Mei 2026",
    imageUrl: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800",
    author: "Bidan Desa",
    views: 156,
    fullContent: "Kesehatan ibu hamil dan anak merupakan agenda prioritas utama desa yang terus digerakkan secara berkala. Berlokasi di Posko Sehat Desa, kader kesehatan desa bersama bidan pembina menyelenggarakan Posyandu Balita Intervensi Gizi dan Posyandu Lansia Aktif.\n\nSelain dilakukan penimbangan berat badan, pencatatan tinggi badan, dan imunisasi berkala, dalam kegiatan kali ini dibagikan pula Pemberian Makanan Tambahan (PMT) berupa olahan sumber protein hewani tinggi dari telur, susu, dan bubur beras kacang hijau organik hasil panen kelompok laskar pangan lokal.\n\nBagi warga lanjut usia, bidan dusun menyediakan fasilitas pemeriksaan tekanan darah, cek kadar gula darah acak, serta penyuluhan latihan fisik ringan guna menjaga kebugaran di masa tua."
  },
  {
    id: "news-6",
    category: "Lingkungan",
    title: "Gerakan Penghijauan Lingkungan: Tanam 2.000 Pohon Trembesi",
    description: "Warga karang taruna bahu-membahu menanam ribuan bibit trembesi serta tanaman buah produktif di area pemukiman dan bantaran irigasi.",
    date: "22 Mei 2026",
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800",
    author: "Karang Taruna Desa",
    views: 412,
    fullContent: "Menjaga kelestarian lingkungan dan mencegah erosi di sepanjang aliran drainase utama dan irigasi yang melintasi kawasan pemukiman warga Desa Sidomulyo, Karang Taruna melaksanakan Gerakan Peduli Hijau.\n\nDalam gerakan ini, ditanam sebanyak 2.000 bibit pohon keras berakar dalam seperti Trembesi, Sengon, Mahoni, dan aneka tanaman buah produktif seperti Mangga dan Alpukat. Bibit buah ditanam di pinggiran pekarangan warga bantaran agar nantinya buahnya dapat dinikmati secara mandiri oleh warga sekitar.\n\nKegiatan ini diikuti dengan antusias oleh generasi muda desa. Sinergi ini diharapkan mampu memberi contoh bagi generasi mendatang untuk mencintai bumi dan menjaga keseimbangan alam demi keselamatan pemukiman."
  }
];

export const PRODUCTS_ITEMS: ProductItem[] = [
  {
    id: "prod-1",
    name: "Kain Batik Tulis Motif Khas Sidomulyo",
    category: "Kain Tradisional",
    price: "Rp 350.000",
    originalPrice: "Rp 400.000",
    imageUrl: "https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&q=80&w=400",
    seller: "Kelompok Batik Sidomulyo Lestari",
    contactNumber: "628123456789",
    description: "Batik tulis buatan tangan asli menggunakan canting malam tradisional dengan pewarna alami dari ekstrak serat alam yang khas. Bahan katun primisima berkualitas tinggi yang adem, nyaman dipakai, dan tidak mudah luntur.",
    rating: 4.9
  },
  {
    id: "prod-2",
    name: "Beras Organik Sido Subur Prima (1kg)",
    category: "Pertanian",
    price: "Rp 24.000",
    imageUrl: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400",
    seller: "Gapoktan Mugi Lestari",
    contactNumber: "628123456789",
    description: "Beras pilihan kualitas premium dari sawah transmigrasi unggul Belitang yang dibudidaya secara organik penuh tanpa menggunakan pestisida kimia. Memiliki indeks glikemik yang rendah sehingga sangat baik untuk kesehatan.",
    rating: 4.8
  },
  {
    id: "prod-3",
    name: "Kerajinan Tas Anyaman Bambu Premium",
    category: "Kerajinan",
    price: "Rp 85.000",
    originalPrice: "Rp 95.000",
    imageUrl: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=400",
    seller: "Seni Anyaman Bambu Lestari",
    contactNumber: "628123456789",
    description: "Tas anyaman bambu artistik serbaguna yang kuat dan awet. Dikerjakan dengan ketelitian tinggi oleh para pengrajin bambu tradisional Desa Sidomulyo. Dilengkapi dengan lapisan pelindung anti jamur dan pengerjaannya sangat rapi.",
    rating: 4.7
  },
  {
    id: "prod-4",
    name: "Madu Hutan Liar Murni Alami (350ml)",
    category: "Konsumsi",
    price: "Rp 120.000",
    imageUrl: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=400",
    seller: "LPHD Rimba Sejahtera",
    contactNumber: "628123456789",
    description: "Madu murni yang dipanen langsung dari sarang lebah Apis dorsata liar di area alami sekitar desa. Tanpa proses pemanasan maupun campuran bahan pengawet sehingga seluruh enzim aktif dan nutrisi baik di dalamnya tetap terjaga utuh.",
    rating: 5.0
  }
];

export const OFFICE_STRUCTURE = [
  { role: "Kepala Desa", name: "Ahmad Fauzi, S.Sos", tenure: "2021 - 2027", photo: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
  { role: "Sekretaris Desa", name: "Slamet Riyadi", tenure: "PNS Kemendagri", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
  { role: "Kaur Keuangan", name: "Sri Wahyuni, A.Md", tenure: "2022 - Sekarang", photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
  { role: "Kaur Perencanaan", name: "Bambang Sutrisno", tenure: "2023 - Sekarang", photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
  { role: "Kasi Pemerintahan", name: "Heru Setiawan", tenure: "2020 - Sekarang", photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
];

export const VILLAGE_HISTORY = `Asal-usul nama Desa Sidomulyo berasal dari perpaduan dua kata bahasa Jawa, yaitu "Sido" yang berarti menjadi atau terlaksana, dan "Mulyo" yang berarti mulia, sejahtera atau berkecukupan. Nama ini mencerminkan doa bersama para perintis daerah transmigrasi asli agar desa agraris ini senantiasa dianugerahi kemuliaan, kemakmuran, dan kesejahteraan sosial jasmani yang abadi bagi seluruh warganya.

Wilayah ini didiami oleh beragam elemen masyarakat transmigran ulet yang tekun mengolah lahan persawahan subur di kawasan Belitang, OKU Timur, Sumatera Selatan. Melalui suplai saluran air irigasi yang bersumber dari bendungan irigasi Belitang, persawahan di Sidomulyo menjelma menjadi lahan subur produktif yang menghasilkan panen gabah melimpah ruah sepanjang tahun.

Sejak berdirinya pemerintahan desa secara administratif formal, Desa Sidomulyo terus bertransformasi menjadi salah satu sentra ketahanan pangan mandiri berbasis pertanian modern dan UMKM kriya unggulan di Kabupaten OKU Timur, Sumatera Selatan.`;
