// AngkaNusa — halaman-halaman situs, dirender dari data.js.
// Setiap halaman punya tautan sendiri (hash route), grafiknya digambar dari
// data yang sama dengan tabelnya, dan semua kontrolnya berfungsi.

import {
  AGE_GROUPS, FACTS, GDP_GROWTH, GDP_NOMINAL, HEADLINE, INFLATION,
  META, POPULATION, POVERTY, PROVINCES, SECTORS, TRADE, UNEMPLOYMENT,
} from "./data.js";
import { barChart, hbarChart, lineChart } from "./charts.js";

function kpiCards() {
  return HEADLINE.map(
    (k) => `<article class="kpi">
      <p class="kpi-label">${k.label}</p>
      <p class="kpi-value">${k.value}</p>
      <p class="kpi-sub">${k.sub}</p>
      <p class="kpi-note">${k.note}</p>
    </article>`,
  ).join("");
}

function factStrip() {
  return FACTS.map(
    (f) => `<li><strong>${f.value}</strong><span>${f.label}</span><em>${f.source}</em></li>`,
  ).join("");
}

function pageHead(eyebrow, title, intro) {
  return `<header class="page-head">
    <p class="eyebrow">${eyebrow}</p>
    <h1>${title}</h1>
    <p class="intro">${intro}</p>
  </header>`;
}

export function renderHome(state) {
  const chart = state.homeChart === "line"
    ? lineChart(GDP_GROWTH, { label: "Pertumbuhan PDB Indonesia 2019–2024" })
    : barChart(GDP_GROWTH, { label: "Pertumbuhan PDB Indonesia 2019–2024" });
  return `${pageHead("Statistik Indonesia · 2024", "Indonesia dalam angka.", "Enam angka utama, tren enam tahun, dan peta penduduk — semuanya dari rilis resmi BPS, Bank Dunia, dan Kementerian Keuangan.")}
  <section class="kpi-grid">${kpiCards()}</section>
  <section class="grid-2">
    <article class="card">
      <div class="card-head">
        <div><h2>Pertumbuhan ekonomi</h2><p>PDB riil, % y-on-y · BPS</p></div>
        <div class="toggle" role="group" aria-label="Jenis grafik">
          <button type="button" data-chart="bar" class="${state.homeChart === "line" ? "" : "on"}" aria-pressed="${state.homeChart !== "line"}">Batang</button>
          <button type="button" data-chart="line" class="${state.homeChart === "line" ? "on" : ""}" aria-pressed="${state.homeChart === "line"}">Garis</button>
        </div>
      </div>
      <div id="home-chart">${chart}</div>
      <p class="card-foot">2020 anjlok ke −2,07% karena pandemi; sejak 2022 tumbuh stabil di atas 5%. <a href="#/ekonomi">Lihat halaman ekonomi →</a></p>
    </article>
    <article class="card">
      <div class="card-head"><div><h2>Inflasi tahunan</h2><p>% y-on-y · BPS</p></div></div>
      ${lineChart(INFLATION, { label: "Inflasi Indonesia 2019–2024" })}
      <p class="card-foot">2024: 1,57% — terendah dalam enam tahun. <a href="#/harga">Lihat halaman harga →</a></p>
    </article>
  </section>
  <section class="card">
    <div class="card-head"><div><h2>Provinsi berpenduduk terbanyak</h2><p>Juta jiwa, 2024 · BPS</p></div><a class="link-btn" href="#/daerah">Semua provinsi →</a></div>
    ${hbarChart(PROVINCES.slice(0, 5).map((p) => ({ name: p.name, value: p.pop })), { label: "Lima provinsi berpenduduk terbanyak", suffix: " jt" })}
  </section>
  <section class="card facts">
    <h2>Sekilas Indonesia</h2>
    <ul class="fact-list">${factStrip()}</ul>
    <p class="card-foot">Sumber: ${META.sources.join(" · ")}. Data terakhir diperbarui ${META.updated}.</p>
  </section>`;
}

export function renderPenduduk() {
  const total = POPULATION[POPULATION.length - 1].value;
  return `${pageHead("Penduduk", "281,6 juta jiwa.", "Indonesia adalah negara berpenduduk terbesar keempat di dunia. Pertumbuhannya melambat, tapi struktur umurnya masih muda: hampir tujuh dari sepuluh penduduk berusia produktif.")}
  <section class="kpi-grid">
    <article class="kpi"><p class="kpi-label">Penduduk 2024</p><p class="kpi-value">${total.toFixed(1).replace(".", ",")} jt</p><p class="kpi-sub">pertengahan 2024 · BPS</p><p class="kpi-note">2019: 268,1 jt</p></article>
    <article class="kpi"><p class="kpi-label">Usia produktif (15–64)</p><p class="kpi-value">69%</p><p class="kpi-sub">BPS 2024, dibulatkan</p><p class="kpi-note">bonus demografi</p></article>
    <article class="kpi"><p class="kpi-label">Anak (0–14)</p><p class="kpi-value">24%</p><p class="kpi-sub">BPS 2024, dibulatkan</p><p class="kpi-note">Lansia 65+: 7%</p></article>
  </section>
  <section class="grid-2">
    <article class="card">
      <div class="card-head"><div><h2>Jumlah penduduk</h2><p>Juta jiwa · BPS</p></div></div>
      ${barChart(POPULATION, { label: "Jumlah penduduk Indonesia 2019–2024" })}
      <p class="card-foot">Tumbuh sekitar 0,8–1,1% per tahun dalam enam tahun terakhir.</p>
    </article>
    <article class="card">
      <div class="card-head"><div><h2>Struktur umur</h2><p>% penduduk · BPS 2024</p></div></div>
      ${hbarChart(AGE_GROUPS.map((a) => ({ name: a.group, value: a.share })), { label: "Struktur umur penduduk 2024", suffix: "%" })}
      <p class="card-foot">Rasio ketergantungan rendah: setiap 100 penduduk produktif menanggung sekitar 45 penduduk non-produktif.</p>
    </article>
  </section>
  <section class="card">
    <div class="card-head"><div><h2>Di mana penduduk tinggal</h2><p>Sepuluh provinsi teratas · BPS 2024</p></div><a class="link-btn" href="#/daerah">Buka peta daerah →</a></div>
    <p class="intro">Pulau Jawa menampung lebih dari separuh penduduk Indonesia, meski luasnya hanya sekitar 7% wilayah daratan.</p>
    ${hbarChart(PROVINCES.map((p) => ({ name: p.name, value: p.pop })), { label: "Sepuluh provinsi berpenduduk terbanyak", suffix: " jt" })}
  </section>`;
}

export function renderEkonomi(state) {
  const year = state.econYear;
  const nominal = GDP_NOMINAL.find((d) => d.year === year);
  const growth = GDP_GROWTH.find((d) => d.year === year);
  const buttons = GDP_NOMINAL.map(
    (d) => `<button type="button" data-year="${d.year}" class="${d.year === year ? "on" : ""}" aria-pressed="${d.year === year}">${d.year}</button>`,
  ).join("");
  return `${pageHead("Ekonomi", "Ekonomi terbesar di Asia Tenggara.", "PDB Indonesia 2024 mencapai Rp22.139 triliun (US$1,40 triliun) dan tumbuh 5,03%. Pilih tahun di bawah untuk melihat angka tiap tahun.")}
  <section class="card">
    <div class="card-head"><div><h2>Angka tiap tahun</h2><p>Pilih tahun — angkanya ikut berubah</p></div><div class="toggle year-toggle" role="group" aria-label="Pilih tahun">${buttons}</div></div>
    <div class="year-panel">
      <div><p class="kpi-label">PDB nominal ${year}</p><p class="kpi-value">Rp${nominal.rp.toLocaleString("id-ID")} T</p></div>
      <div><p class="kpi-label">Pertumbuhan ${year}</p><p class="kpi-value">${growth.value.toFixed(2).replace(".", ",")}%</p></div>
      <div><p class="kpi-label">PDB per kapita 2024</p><p class="kpi-value">US$4.925</p></div>
    </div>
  </section>
  <section class="grid-2">
    <article class="card">
      <div class="card-head"><div><h2>Pertumbuhan PDB</h2><p>% y-on-y · BPS</p></div></div>
      ${barChart(GDP_GROWTH, { label: "Pertumbuhan PDB 2019–2024" })}
      <p class="card-foot">Kontraksi 2020 (−2,07%) adalah yang pertama sejak krisis 1998.</p>
    </article>
    <article class="card">
      <div class="card-head"><div><h2>PDB nominal</h2><p>Rp triliun · BPS</p></div></div>
      ${barChart(GDP_NOMINAL.map((d) => ({ year: d.year, value: d.rp / 1000 })), { label: "PDB nominal 2019–2024, ribu triliun rupiah" })}
      <p class="card-foot">Angka grafik dalam ribu triliun rupiah; 2024 = Rp22.139 triliun.</p>
    </article>
  </section>
  <section class="grid-2">
    <article class="card">
      <div class="card-head"><div><h2>Apa yang menggerakkan PDB</h2><p>Pangsa PDB 2024 · BPS</p></div></div>
      ${hbarChart(SECTORS.map((s) => ({ name: s.name, value: s.share })), { label: "Pangsa PDB menurut lapangan usaha 2024", suffix: "%" })}
      <p class="card-foot">Industri pengolahan tetap penyumbang terbesar, 18,7% dari PDB.</p>
    </article>
    <article class="card">
      <div class="card-head"><div><h2>Perdagangan luar negeri</h2><p>US$ miliar · BPS ${TRADE.year}</p></div></div>
      <div class="trade">
        <div><p class="kpi-label">Ekspor</p><p class="kpi-value">US$${TRADE.exports.toFixed(1).replace(".", ",")} M</p></div>
        <div><p class="kpi-label">Impor</p><p class="kpi-value">US$${TRADE.imports.toFixed(1).replace(".", ",")} M</p></div>
        <div><p class="kpi-label">Surplus</p><p class="kpi-value">US$${TRADE.surplus.toFixed(1).replace(".", ",")} M</p></div>
      </div>
      <p class="card-foot">Surplus perdagangan berlanjut; ekspor didorong batu bara, minyak sawit, dan nikel olahan.</p>
    </article>
  </section>`;
}

export function renderHarga() {
  return `${pageHead("Harga", "Inflasi 1,57% pada 2024.", "Inflasi Indonesia 2024 adalah yang terendah dalam enam tahun — di dalam sasaran Bank Indonesia 2,5% ±1%. Lonjakan 2022 (5,51%) terjadi saat harga BBM bersubsidi disesuaikan.")}
  <section class="kpi-grid">
    <article class="kpi"><p class="kpi-label">Inflasi 2024</p><p class="kpi-value">1,57%</p><p class="kpi-sub">y-on-y · BPS</p><p class="kpi-note">Desember 2024</p></article>
    <article class="kpi"><p class="kpi-label">Inflasi 2023</p><p class="kpi-value">2,61%</p><p class="kpi-sub">y-on-y · BPS</p><p class="kpi-note">turun dari 5,51%</p></article>
    <article class="kpi"><p class="kpi-label">Tertinggi 6 tahun</p><p class="kpi-value">5,51%</p><p class="kpi-sub">2022 · BPS</p><p class="kpi-note">penyesuaian BBM</p></article>
  </section>
  <section class="card">
    <div class="card-head"><div><h2>Inflasi tahunan</h2><p>% y-on-y · BPS</p></div></div>
    ${lineChart(INFLATION, { label: "Inflasi Indonesia 2019–2024" })}
    <p class="card-foot">Setelah lonjakan 2022, inflasi kembali ke kisaran sasaran dan bertahan rendah sepanjang 2023–2024.</p>
  </section>
  <section class="card">
    <h2>Kenapa angka ini penting</h2>
    <p class="intro">Inflasi mengukur seberapa cepat harga kebutuhan sehari-hari naik. Di 1,57%, daya beli terjaga — tapi angka nasional menyembunyikan perbedaan antar daerah dan antar kelompok barang, terutama pangan.</p>
  </section>`;
}

export function renderKerja() {
  return `${pageHead("Kerja", "Pengangguran 4,91%.", "Tingkat pengangguran terbuka Agustus 2024 adalah yang terendah sejak sebelum pandemi. Tapi di balik angka itu, hampir enam dari sepuluh pekerja masih bekerja di sektor informal.")}
  <section class="kpi-grid">
    <article class="kpi"><p class="kpi-label">Pengangguran</p><p class="kpi-value">4,91%</p><p class="kpi-sub">Agustus 2024 · BPS</p><p class="kpi-note">7,47 jt orang</p></article>
    <article class="kpi"><p class="kpi-label">Penduduk bekerja</p><p class="kpi-value">144,6 jt</p><p class="kpi-sub">Agustus 2024 · BPS</p><p class="kpi-note">+4,79 jt dari 2023</p></article>
    <article class="kpi"><p class="kpi-label">Pekerja informal</p><p class="kpi-value">±59%</p><p class="kpi-sub">Agustus 2024 · BPS</p><p class="kpi-note">87,9 jt orang</p></article>
  </section>
  <section class="grid-2">
    <article class="card">
      <div class="card-head"><div><h2>Pengangguran terbuka</h2><p>% angkatan kerja, Agustus · BPS</p></div></div>
      ${barChart(UNEMPLOYMENT, { label: "Tingkat pengangguran terbuka 2019–2024" })}
      <p class="card-foot">Puncaknya 7,07% pada 2020; pulih penuh pada 2024 di bawah level pra-pandemi.</p>
    </article>
    <article class="card">
      <div class="card-head"><div><h2>Kemiskinan</h2><p>% penduduk, Maret · BPS</p></div></div>
      ${lineChart(POVERTY, { label: "Tingkat kemiskinan 2019–2024" })}
      <p class="card-foot">September 2024: 8,57% (24,06 jt orang) — terendah sepanjang sejarah pencatatan BPS.</p>
    </article>
  </section>
  <section class="card">
    <h2>Yang belum selesai</h2>
    <p class="intro">Pengangguran turun, tapi kualitas pekerjaan masih jadi pekerjaan rumah: sekitar 59% pekerja berada di sektor informal tanpa jaminan sosial penuh, dan kesenjangan pendapatan (rasio Gini 0,379, Maret 2024) bergerak pelan.</p>
  </section>`;
}

export function renderDaerah(state) {
  const query = (state.daerahQuery ?? "").toLowerCase();
  const rows = PROVINCES.filter((p) => p.name.toLowerCase().includes(query));
  const sorted = [...rows].sort((a, b) => {
    if (state.daerahSort === "name") return state.daerahDir * a.name.localeCompare(b.name, "id");
    return state.daerahDir * (a.pop - b.pop);
  });
  const arrow = state.daerahDir === 1 ? "↑" : "↓";
  const body = sorted.map((p) => {
    const share = ((p.pop / 281.6) * 100).toFixed(1).replace(".", ",");
    return `<tr><td>${p.name}</td><td class="num">${p.pop.toFixed(1).replace(".", ",")}</td><td class="num">${share}%</td></tr>`;
  }).join("");
  return `${pageHead("Daerah", "38 provinsi, satu peta penduduk.", "Sepuluh provinsi di bawah ini menampung sekitar 78% penduduk Indonesia. Cari nama provinsi, atau klik judul kolom untuk mengurutkan.")}
  <section class="card">
    <div class="card-head">
      <div><h2>Provinsi berpenduduk terbanyak</h2><p>Juta jiwa, 2024 · BPS</p></div>
      <label class="search">Cari provinsi <input id="daerah-search" type="search" placeholder="mis. Jawa" value="${state.daerahQuery ?? ""}" autocomplete="off"></label>
    </div>
    <div class="table-wrap"><table>
      <thead><tr>
        <th><button type="button" data-sort="name">Provinsi ${state.daerahSort === "name" ? arrow : ""}</button></th>
        <th class="num"><button type="button" data-sort="pop">Penduduk (jt) ${state.daerahSort === "pop" ? arrow : ""}</button></th>
        <th class="num">Pangsa nasional</th>
      </tr></thead>
      <tbody>${body || `<tr><td colspan="3">Tidak ada provinsi bernama “${state.daerahQuery}”.</td></tr>`}</tbody>
    </table></div>
    <p class="card-foot">Menampilkan ${sorted.length} dari 10 provinsi teratas · Angka dibulatkan dari rilis BPS 2024.</p>
  </section>
  <section class="card">
    <div class="card-head"><div><h2>Sepuluh besar, divisualkan</h2><p>Juta jiwa · BPS 2024</p></div></div>
    ${hbarChart(PROVINCES.map((p) => ({ name: p.name, value: p.pop })), { label: "Sepuluh provinsi berpenduduk terbanyak", suffix: " jt" })}
    <p class="card-foot">Tiga provinsi di Jawa — Barat, Timur, Tengah — saja sudah 130,6 juta jiwa, lebih dari 46% penduduk nasional.</p>
  </section>`;
}
