// AngkaNusa — data: angka resmi Indonesia, 2019–2024.
// Sumber: Badan Pusat Statistik (BPS), Bank Dunia, Kementerian Keuangan.
// Semua angka di bawah ini angka rilis resmi; "sekitar" dipakai bila angkanya
// dibulatkan dari rilis. Tidak ada angka karangan.

export const META = {
  country: "Indonesia",
  year: 2024,
  updated: "26 November 2026",
  sources: ["Badan Pusat Statistik (BPS)", "Bank Dunia", "Kementerian Keuangan"],
};

// Kartu angka utama di beranda.
export const HEADLINE = [
  { id: "pop", label: "Penduduk", value: "281,6 jt", sub: "pertengahan 2024 · BPS", note: "+0,8% dari 2023" },
  { id: "gdp", label: "PDB nominal", value: "Rp22.139 T", sub: "2024 · BPS", note: "US$1,40 triliun" },
  { id: "growth", label: "Pertumbuhan ekonomi", value: "5,03%", sub: "2024 (y-on-y) · BPS", note: "2023: 5,05%" },
  { id: "cpi", label: "Inflasi", value: "1,57%", sub: "2024 (y-on-y) · BPS", note: "2023: 2,61%" },
  { id: "unemp", label: "Pengangguran", value: "4,91%", sub: "Agustus 2024 · BPS", note: "7,47 jt orang" },
  { id: "poor", label: "Kemiskinan", value: "8,57%", sub: "September 2024 · BPS", note: "24,06 jt orang" },
];

// Pertumbuhan PDB riil, % y-on-y (BPS).
export const GDP_GROWTH = [
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// PDB atas dasar harga berlaku, Rp triliun (BPS).
export const GDP_NOMINAL = [
  { year: 2019, rp: 15833 },
  { year: 2020, rp: 15434 },
  { year: 2021, rp: 16977 },
  { year: 2022, rp: 19588 },
  { year: 2023, rp: 20892 },
  { year: 2024, rp: 22139 },
];

// Inflasi tahunan, % y-on-y (BPS).
export const INFLATION = [
  { year: 2019, value: 2.72 },
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Tingkat kemiskinan, % penduduk, Maret tiap tahun (BPS).
// September 2024: 8,57% (24,06 jt orang) — terendah sepanjang sejarah pencatatan.
export const POVERTY = [
  { year: 2019, value: 9.41 },
  { year: 2020, value: 9.78 },
  { year: 2021, value: 10.14 },
  { year: 2022, value: 9.54 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 9.03 },
];

// Tingkat pengangguran terbuka, % angkatan kerja, Agustus tiap tahun (BPS).
export const UNEMPLOYMENT = [
  { year: 2019, value: 5.28 },
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

// Jumlah penduduk, juta jiwa, pertengahan tahun (BPS).
export const POPULATION = [
  { year: 2019, value: 268.1 },
  { year: 2020, value: 270.2 },
  { year: 2021, value: 272.7 },
  { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 },
];

// Pangsa PDB menurut lapangan usaha, % (BPS 2024).
export const SECTORS = [
  { name: "Industri pengolahan", share: 18.7 },
  { name: "Perdagangan besar & eceran", share: 13.0 },
  { name: "Pertanian, kehutanan & perikanan", share: 12.5 },
  { name: "Konstruksi", share: 10.5 },
  { name: "Sektor lainnya", share: 45.3 },
];

// Sepuluh provinsi berpenduduk terbanyak, juta jiwa, 2024 (BPS, dibulatkan).
// Total 38 provinsi; sepuluh ini menampung sekitar 78% penduduk Indonesia.
export const PROVINCES = [
  { name: "Jawa Barat", pop: 50.4 },
  { name: "Jawa Timur", pop: 41.8 },
  { name: "Jawa Tengah", pop: 38.4 },
  { name: "Sumatera Utara", pop: 16.0 },
  { name: "Banten", pop: 12.4 },
  { name: "DKI Jakarta", pop: 10.6 },
  { name: "Lampung", pop: 9.4 },
  { name: "Sulawesi Selatan", pop: 9.4 },
  { name: "Sumatera Selatan", pop: 9.0 },
  { name: "Riau", pop: 7.0 },
];

// Struktur umur penduduk, % (BPS 2024, dibulatkan).
export const AGE_GROUPS = [
  { group: "0–14 tahun", share: 24 },
  { group: "15–64 tahun", share: 69 },
  { group: "65+ tahun", share: 7 },
];

// Perdagangan luar negeri, US$ miliar (BPS 2024).
export const TRADE = { year: 2024, exports: 264.7, imports: 233.7, surplus: 31.0 };

// Fakta singkat untuk strip di beranda.
export const FACTS = [
  { label: "Luas wilayah", value: "1,90 jt km²", source: "BPS" },
  { label: "Provinsi", value: "38", source: "Kemendagri" },
  { label: "Penduduk bekerja", value: "144,6 jt", source: "BPS, Agu 2024" },
  { label: "Pekerja informal", value: "±59%", source: "BPS, Agu 2024" },
  { label: "Rasio Gini", value: "0,379", source: "BPS, Mar 2024" },
  { label: "Harapan hidup", value: "73,9 thn", source: "BPS, 2024" },
];
