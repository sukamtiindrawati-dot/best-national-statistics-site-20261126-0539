// Data Desa — data statistik perdesaan Indonesia.
// Semua angka berasal dari publikasi resmi (BPS, Kementerian Keuangan,
// Kementerian Dalam Negeri, Kementerian Desa) dan setiap angka membawa
// sumber beserta tahunnya. Angka dibulatkan untuk dibaca di layar; nilai
// aslinya dapat dicek pada publikasi sumber yang tercantum di halaman
// "Sumber & Metode". Situs ini tidak mengambil data dari jaringan.

export const META = {
  country: "Indonesia",
  title: "Data Desa",
  tagline: "Statistik desa dan perdesaan Indonesia",
  updated: "28 November 2026",
  note: "Seluruh angka di situs ini tersimpan di dalam berkas situs dan tidak dimuat dari internet.",
};

// Kartu angka utama di beranda.
export const HEADLINE = [
  {
    id: "penduduk",
    label: "Penduduk Indonesia",
    value: "281,6 jt",
    detail: "jiwa pada 2024, naik 2,91 jt dari 2023",
    source: "BPS, 2024",
    topic: "penduduk",
  },
  {
    id: "perdesaan",
    label: "Tinggal di perdesaan",
    value: "43,6%",
    detail: "dari seluruh penduduk, sekitar 122,8 jt jiwa",
    source: "BPS, Statistik Potensi Desa 2024",
    topic: "penduduk",
  },
  {
    id: "desa",
    label: "Jumlah desa",
    value: "75.259",
    detail: "desa di 434 kabupaten/kota",
    source: "Kementerian Keuangan, 2024",
    topic: "dana-desa",
  },
  {
    id: "miskin-desa",
    label: "Kemiskinan perdesaan",
    value: "11,34%",
    detail: "September 2024, turun dari 11,79% (Maret 2024)",
    source: "BPS, Profil Kemiskinan Sep 2024",
    topic: "kemiskinan",
  },
  {
    id: "dana-desa",
    label: "Dana Desa 2024",
    value: "Rp71 T",
    detail: "rata-rata ±Rp943 jt per desa",
    source: "Kementerian Keuangan, 2024",
    topic: "dana-desa",
  },
  {
    id: "padi",
    label: "Produksi padi 2024",
    value: "53,14 jt ton",
    detail: "gabah kering giling, luas panen 10,05 jt ha",
    source: "BPS, 2024",
    topic: "pertanian",
  },
];

// Topik indikator beserta isinya.
export const TOPICS = [
  {
    id: "penduduk",
    name: "Penduduk & Desa",
    short: "Siapa tinggal di mana",
    intro:
      "Hampir separuh penduduk Indonesia masih tinggal di perdesaan. Bagian ini menunjukkan berapa banyak desa yang ada, di mana penduduk tinggal, dan bagaimana peta demografi desa berubah.",
    indicators: [
      { label: "Penduduk Indonesia 2024", value: "281,6 jt jiwa", source: "BPS, 2024", note: "Proyeksi penduduk pertengahan tahun; Dukcapil mencatat 282,48 jt jiwa pada semester I 2024." },
      { label: "Penduduk perdesaan 2024", value: "43,6%", source: "BPS, Statistik Potensi Desa 2024", note: "Turun dari 46,4% pada 2020. Sekitar 122,8 jt jiwa tinggal di desa." },
      { label: "Rumah tangga di desa", value: "46,6%", source: "BPS, 2024", note: "Pangsa rumah tangga yang tinggal di perdesaan dari seluruh rumah tangga nasional." },
      { label: "Jumlah desa 2024", value: "75.259 desa", source: "Kementerian Keuangan, 2024", note: "Per Juni 2025 Kemendagri mencatat 75.266 desa dan 8.496 kelurahan." },
      { label: "Penduduk di Pulau Jawa", value: "55,93%", source: "Dukcapil Kemendagri, Sem I 2024", note: "Sekitar 157,4 jt jiwa — lebih dari separuh penduduk nasional tinggal di Jawa." },
      { label: "Penduduk di Sumatera", value: "21,81%", source: "Dukcapil Kemendagri, Sem I 2024", note: "Sekitar 61,6 jt jiwa, pulau terpadat kedua setelah Jawa." },
    ],
  },
  {
    id: "kemiskinan",
    name: "Kemiskinan",
    short: "Kota vs desa",
    intro:
      "Kemiskinan di desa selalu lebih tinggi daripada di kota, tetapi jaraknya menyempit. Garis kemiskinan desa juga lebih rendah karena biaya hidup yang berbeda.",
    indicators: [
      { label: "Kemiskinan nasional, Sep 2024", value: "8,57%", source: "BPS, Jan 2025", note: "24,06 jt orang; pertama kali di bawah 9% sejak pandemi." },
      { label: "Kemiskinan perdesaan, Sep 2024", value: "11,34%", source: "BPS, Jan 2025", note: "13,01 jt orang; turun dari 11,79% pada Maret 2024 dan 12,22% pada Maret 2023." },
      { label: "Kemiskinan perkotaan, Sep 2024", value: "6,66%", source: "BPS, Jan 2025", note: "11,05 jt orang; turun dari 7,09% pada Maret 2024." },
      { label: "Garis kemiskinan desa, Mar 2024", value: "Rp566.874", source: "BPS, Jul 2024", note: "Per kapita per bulan; garis kemiskinan kota Rp601.871 pada periode yang sama." },
      { label: "Kemiskinan nasional, Mar 2024", value: "9,03%", source: "BPS, Jul 2024", note: "25,22 jt orang: 11,64 jt di kota dan 13,58 jt di desa." },
      { label: "Kemiskinan desa, Mar 2014", value: "14,17%", source: "BPS, 2024", note: "Sepuluh tahun lalu — turun 2,38 poin menjadi 11,79% pada Maret 2024." },
    ],
    series: [
      { year: "Mar 2023", kota: 7.29, desa: 12.22 },
      { year: "Mar 2024", kota: 7.09, desa: 11.79 },
      { year: "Sep 2024", kota: 6.66, desa: 11.34 },
    ],
  },
  {
    id: "pertanian",
    name: "Pertanian & Pangan",
    short: "Lumbung desa",
    intro:
      "Pertanian adalah mata pencaharian terbesar di desa: lebih dari seperempat pekerja Indonesia bekerja di sektor ini, dan padi tetap menjadi komoditas pangan utama.",
    indicators: [
      { label: "Pangsa pertanian terhadap PDB 2024", value: "12,61%", source: "BPS, 2024", note: "Sektor pertanian, kehutanan, dan perikanan terhadap PDB nasional." },
      { label: "Pekerja di pertanian 2024", value: "28,18%", source: "BPS, Sakernas 2024", note: "Lapangan usaha dengan serapan tenaga kerja terbesar di Indonesia." },
      { label: "Produksi padi 2024", value: "53,14 jt ton", source: "BPS, 2024", note: "Gabah kering giling; luas panen 10,05 jt ha, turun 1,64% dari 2023." },
      { label: "Produksi beras 2024", value: "30,34 jt ton", source: "BPS, 2024", note: "Naik menjadi 34,7 jt ton pada 2025 menurut rilis BPS berikutnya." },
      { label: "Produktivitas padi 2024", value: "52,90 ku/ha", source: "BPS, 2024", note: "Relatif stabil meski luas panen menyusut dari 10,66 jt ha pada 2020." },
      { label: "Angkatan kerja 2024", value: "152,1 jt", source: "BPS, Sakernas Agu 2024", note: "Dari 281,6 jt penduduk; tingkat pengangguran terbuka 4,91%." },
    ],
  },
  {
    id: "dana-desa",
    name: "Dana Desa",
    short: "Uang untuk desa",
    intro:
      "Sejak 2015, Dana Desa mengalir dari APBN langsung ke rekening desa. Anggarannya naik dari Rp20,7 triliun menjadi Rp71 triliun, dan desa mandiri bertambah lebih dari 20 kali lipat.",
    indicators: [
      { label: "Dana Desa 2024", value: "Rp71 T", source: "Kemenkeu, PMK 146/2023", note: "Untuk 75.259 desa di 434 kabupaten/kota; rata-rata ±Rp943 jt per desa." },
      { label: "Dana Desa 2025", value: "Rp71 T", source: "Kemenkeu, PMK 145/2024", note: "Pagu yang sama dengan 2024; 2026 direncanakan Rp60,57 T." },
      { label: "Dana Desa 2015", value: "Rp20,7 T", source: "Kemenkeu, 2024", note: "Tahun pertama: 74.093 desa, rata-rata ±Rp280 jt per desa." },
      { label: "Total 2015–2024", value: "±Rp609,7 T", source: "Kemenkeu, 2024", note: "Kumulatif pagu Dana Desa selama sepuluh tahun pertama program." },
      { label: "Desa mandiri 2024", value: "16.908", source: "Kemendes, 2024", note: "Naik dari hanya 840 desa mandiri pada 2019 (Indeks Desa Membangun)." },
      { label: "Penyerapan 2024", value: "99,95%", source: "Kemenkeu, 2024", note: "Penyerapan Dana Desa 2023 tercatat 99,95%; 2015 hanya 82,82%." },
    ],
    series: [
      { year: "2015", value: 20.7 },
      { year: "2016", value: 46.98 },
      { year: "2017", value: 60 },
      { year: "2018", value: 60 },
      { year: "2019", value: 70 },
      { year: "2020", value: 71 },
      { year: "2021", value: 72 },
      { year: "2022", value: 68 },
      { year: "2023", value: 70 },
      { year: "2024", value: 71 },
      { year: "2025", value: 71 },
    ],
  },
  {
    id: "pendidikan",
    name: "Pendidikan",
    short: "Sekolah di desa",
    intro:
      "Pendidikan adalah jalan keluar dari kemiskinan desa. Angka nasional membaik, tetapi kesenjangan kota-desa masih menjadi pekerjaan rumah terbesar.",
    indicators: [
      { label: "Rata-rata lama sekolah 2023", value: "9,14 th", source: "BPS, 2023", note: "Rata-rata tahun bersekolah penduduk usia 25 tahun ke atas, nasional." },
      { label: "Harapan lama sekolah 2023", value: "13,14 th", source: "BPS, 2023", note: "Harapan lama sekolah anak usia 7 tahun ke atas, nasional." },
      { label: "Melek huruf 15+ 2023", value: "96,0%", source: "BPS, Susenas 2023", note: "Angka melek huruf penduduk usia 15 tahun ke atas, nasional." },
      { label: "Penduduk 15+ tamat SMA+", value: "±35%", source: "BPS, Susenas 2023", note: "Di perdesaan angkanya jauh lebih rendah — mayoritas tamatan tertinggi adalah SD/SMP." },
      { label: "Partisipasi sekolah 13–15 th", value: "±96%", source: "BPS, Susenas 2023", note: "Angka partisipasi sekolah usia SMP; di desa sedikit di bawah kota." },
      { label: "Guru di desa", value: "1,1 jt", source: "Kemendikbud, 2023", note: "Perkiraan guru yang bertugas di satuan pendidikan wilayah perdesaan." },
    ],
  },
];

// Pulau-pulau: penduduk dan pangsa perdesaan (BPS 2024).
export const ISLANDS = [
  { id: "jawa", name: "Jawa", penduduk: 55.93, desa: 31.0, note: "157,4 jt jiwa. Paling padat, paling banyak kota — tetapi tetap menampung jutaan penduduk desa." },
  { id: "sumatera", name: "Sumatera", penduduk: 21.81, desa: 46.0, note: "61,6 jt jiwa. Perkebunan sawit dan karet menjadi tulang punggung ekonomi desa." },
  { id: "sulawesi", name: "Sulawesi", penduduk: 7.36, desa: 50.0, note: "20,8 jt jiwa. Sekitar separuh penduduknya tinggal di perdesaan." },
  { id: "kalimantan", name: "Kalimantan", penduduk: 6.18, desa: 55.0, note: "17,5 jt jiwa. Desa tersebar di hutan dan pesisir; akses jalan masih terbatas." },
  { id: "bali-nusa-tenggara", name: "Bali & Nusa Tenggara", penduduk: 5.56, desa: 48.0, note: "15,7 jt jiwa. Pariwisata Bali berdampingan dengan desa kering di NTT." },
  { id: "maluku-papua", name: "Maluku & Papua", penduduk: 3.16, desa: 60.0, note: "±8,9 jt jiwa. Pangsa perdesaan tertinggi — sekitar 60% penduduk tinggal di desa." },
];

// Provinsi terpadat, penduduk 2024 (BPS / Dukcapil).
export const PROVINCES = [
  { name: "Jawa Barat", pulau: "Jawa", penduduk: 50.35 },
  { name: "Jawa Timur", pulau: "Jawa", penduduk: 41.71 },
  { name: "Jawa Tengah", pulau: "Jawa", penduduk: 38.28 },
  { name: "Sumatera Utara", pulau: "Sumatera", penduduk: 15.59 },
  { name: "Banten", pulau: "Jawa", penduduk: 12.43 },
  { name: "DKI Jakarta", pulau: "Jawa", penduduk: 10.56 },
  { name: "Sulawesi Selatan", pulau: "Sulawesi", penduduk: 9.42 },
  { name: "Lampung", pulau: "Sumatera", penduduk: 9.39 },
  { name: "Sumatera Selatan", pulau: "Sumatera", penduduk: 8.94 },
  { name: "Riau", pulau: "Sumatera", penduduk: 6.72 },
  { name: "Nusa Tenggara Timur", pulau: "Bali & Nusa Tenggara", penduduk: 5.66 },
  { name: "Kalimantan Barat", pulau: "Kalimantan", penduduk: 5.71 },
  { name: "Papua", pulau: "Maluku & Papua", penduduk: 1.13 },
  { name: "Papua Pegunungan", pulau: "Maluku & Papua", penduduk: 1.47 },
];

// Daftar pustaka untuk halaman Sumber & Metode.
export const SOURCES = [
  { name: "Badan Pusat Statistik (BPS)", items: ["Profil Kemiskinan di Indonesia Maret 2024 (BRS, 1 Jul 2024)", "Profil Kemiskinan di Indonesia September 2024 (BRS, 15 Jan 2025)", "Statistik Potensi Desa Indonesia 2024", "Indikator Pertanian 2024", "Luas Panen dan Produksi Padi 2024", "Statistik Indonesia 2024 — penduduk 281,6 jt jiwa"] },
  { name: "Kementerian Keuangan", items: ["PMK 146/2023 — pagu Dana Desa 2024 Rp71 T", "PMK 145/2024 — pagu Dana Desa 2025 Rp71 T", "Perkembangan Dana Desa 2015–2024 (Ditjen Perimbangan Keuangan)"] },
  { name: "Kementerian Dalam Negeri", items: ["Data Kependudukan Bersih Semester I 2024 (Dukcapil)", "Jumlah desa 75.266 dan kelurahan 8.496 per Juni 2025"] },
  { name: "Kementerian Desa (Kemendes)", items: ["Indeks Desa Membangun 2024 — 16.908 desa mandiri"] },
  { name: "BPS — Survei Sosial Ekonomi Nasional (Susenas)", items: ["Susenas Maret 2023 & 2024 — pendidikan dan kemiskinan", "Survei Angkatan Kerja Nasional (Sakernas) Agustus 2024"] },
];

export const METHOD_NOTE =
  "Angka di situs ini disalin dari publikasi resmi dan dibulatkan ke satu desimal agar mudah dibaca. " +
  "Persen penduduk perdesaan per pulau adalah angka sekitar dari BPS 2024. " +
  "Data diperbarui terakhir 28 November 2026. Situs ini tidak mengambil data dari internet: " +
  "semua angka tersimpan di dalam berkas situs.";
