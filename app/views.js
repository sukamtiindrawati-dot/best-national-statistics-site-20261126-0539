// views.js — perute hash dan semua halaman situs Data Desa.
// Setiap halaman dirender dari data.js; tidak ada konten kosong:
// setiap tautan membuka halaman nyata dengan angka dan grafik.

import { HEADLINE, TOPICS, ISLANDS, PROVINCES, SOURCES, METHOD_NOTE, META } from "./data.js";
import { barChart, columnChart, groupedChart } from "./charts.js";

const NAV = [
  { hash: "#/", label: "Beranda" },
  { hash: "#/indikator", label: "Indikator" },
  { hash: "#/wilayah", label: "Wilayah" },
  { hash: "#/dana-desa", label: "Dana Desa" },
  { hash: "#/sumber", label: "Sumber & Metode" },
];

function navHtml(active) {
  return (
    '<nav class="topnav" aria-label="Navigasi utama">' +
    NAV.map(function (item) {
      const on = item.hash === active || (active === "#/indikator" && item.hash === "#/indikator");
      return '<a href="' + item.hash + '"' + (on ? ' class="active" aria-current="page"' : "") + ">" + item.label + "</a>";
    }).join("") +
    "</nav>"
  );
}

function headlineCards() {
  return (
    '<section class="cards" aria-label="Angka utama">' +
    HEADLINE.map(function (h) {
      return (
        '<article class="card"><p class="card-label">' + h.label + "</p>" +
        '<p class="card-value">' + h.value + "</p>" +
        '<p class="card-detail">' + h.detail + "</p>" +
        '<p class="card-source">Sumber: ' + h.source + "</p>" +
        '<p><a class="card-link" href="#/indikator/' + h.topic + '">Lihat indikator &rarr;</a></p></article>'
      );
    }).join("") +
    "</section>"
  );
}

function homeView() {
  const pulauRows = ISLANDS.map(function (p) {
    return { label: p.name, value: p.desa, display: p.desa.toFixed(0) + "% tinggal di desa", color: "#2e7d32" };
  });
  return (
    "<section class=\"hero\"><h1>Desa adalah Indonesia juga.</h1>" +
    "<p class=\"lede\">43,6% penduduk Indonesia — sekitar 122,8 juta jiwa — tinggal di perdesaan. " +
    "Data Desa mengumpulkan angka resmi tentang desa: siapa yang tinggal di sana, " +
    "seberapa miskin mereka, apa yang mereka tanam, dan berapa Dana Desa yang sampai ke mereka.</p>" +
    "<p class=\"hero-meta\">Data: BPS, Kementerian Keuangan, Kemendagri &middot; Terakhir diperbarui " + META.updated + "</p>" +
    '<p><a class="button" href="#/indikator">Jelajahi indikator</a> <a class="button secondary" href="#/wilayah">Lihat per wilayah</a></p></section>' +
    headlineCards() +
    '<section class="panel"><h2>Pangsa penduduk perdesaan per pulau, 2024</h2>' +
    "<p>Di Papua dan Kalimantan, mayoritas penduduk masih tinggal di desa. Di Jawa, desa berbagi ruang dengan kota-kota besar.</p>" +
    barChart(pulauRows) +
    '<p class="source-line">Sumber: BPS, Statistik Potensi Desa 2024. Angka per pulau adalah nilai sekitar.</p>' +
    '<p><a href="#/wilayah">Buka penjelajah wilayah &rarr;</a></p></section>' +
    '<section class="panel"><h2>Lima topik, satu cerita</h2><ul class="topic-list">' +
    TOPICS.map(function (t) {
      return '<li><a href="#/indikator/' + t.id + '"><strong>' + t.name + "</strong><span>" + t.short + "</span></a></li>";
    }).join("") +
    "</ul></section>" +
    '<section class="panel note"><h2>Kenapa desa?</h2><p>Statistik nasional sering dibaca dari kota. Padahal desa menampung 75.259 pemerintahan desa, ' +
    "seperempat lebih tenaga kerja pertanian, dan sebagian besar penduduk miskin Indonesia. " +
    "Situs ini membalik lensanya: Indonesia dilihat dari desa.</p></section>"
  );
}

function topicTabs(activeId) {
  return (
    '<div class="tabs" role="tablist" aria-label="Topik indikator">' +
    TOPICS.map(function (t) {
      return '<a href="#/indikator/' + t.id + '" role="tab"' + (t.id === activeId ? ' class="active" aria-selected="true"' : "") + ">" + t.name + "</a>";
    }).join("") +
    "</div>"
  );
}

function indicatorCards(topic) {
  return (
    '<section class="cards">' +
    topic.indicators.map(function (ind) {
      return (
        '<article class="card"><p class="card-label">' + ind.label + "</p>" +
        '<p class="card-value small">' + ind.value + "</p>" +
        '<p class="card-detail">' + ind.note + "</p>" +
        '<p class="card-source">Sumber: ' + ind.source + "</p></article>"
      );
    }).join("") +
    "</section>"
  );
}

function topicView(topicId) {
  const topic = TOPICS.find(function (t) { return t.id === topicId; }) || TOPICS[0];
  let chart = "";
  if (topic.id === "kemiskinan" && topic.series) {
    chart =
      '<section class="panel"><h2>Kemiskinan kota vs desa (%)</h2>' +
      groupedChart(topic.series) +
      '<p class="source-line">Sumber: BPS, Profil Kemiskinan Maret 2023 – September 2024. ' +
      "Kesenjangan kota-desa menyempit dari 4,93 poin (Mar 2023) menjadi 4,68 poin (Sep 2024).</p></section>";
  }
  if (topic.id === "dana-desa" && topic.series) {
    const rows = topic.series.map(function (r) {
      return { label: r.year, value: r.value, display: "Rp" + String(r.value).replace(".", ",") + " T" };
    });
    chart =
      '<section class="panel"><h2>Pagu Dana Desa 2015–2025 (Rp triliun)</h2>' +
      columnChart(rows) +
      '<p class="source-line">Sumber: Kementerian Keuangan, Ditjen Perimbangan Keuangan. ' +
      "Pagu sempat turun pada 2022 (Rp68 T) lalu kembali ke Rp71 T.</p></section>";
  }
  if (topic.id === "penduduk") {
    const rows = ISLANDS.map(function (p) {
      return { label: p.name, value: p.penduduk, display: p.penduduk.toFixed(2).replace(".", ",") + "%" };
    });
    chart =
      '<section class="panel"><h2>Sebaran penduduk per pulau, 2024 (%)</h2>' +
      barChart(rows) +
      '<p class="source-line">Sumber: Dukcapil Kemendagri, Semester I 2024. Jawa 55,93%, Sumatera 21,81%, Sulawesi 7,36%, Kalimantan 6,18%.</p></section>';
  }
  return (
    "<h1>Indikator: " + topic.name + "</h1>" +
    '<p class="lede">' + topic.intro + "</p>" +
    topicTabs(topic.id) +
    indicatorCards(topic) +
    chart +
    '<p><a href="#/sumber">Periksa sumber setiap angka &rarr;</a></p>'
  );
}

function wilayahView() {
  const rows = PROVINCES.map(function (p) {
    return (
      '<tr><td>' + p.name + "</td><td>" + p.pulau + "</td>" +
      '<td class="num">' + p.penduduk.toFixed(2).replace(".", ",") + "</td></tr>"
    );
  }).join("");
  return (
    "<h1>Wilayah</h1>" +
    '<p class="lede">Bandingkan pulau dan provinsi: di mana penduduk tinggal, dan seberapa besar porsi perdesaannya. ' +
    "Klik nama pulau untuk membaca catatannya, ketik di kotak cari untuk menyaring provinsi, " +
    "dan klik judul kolom untuk mengurutkan tabel.</p>" +
    '<section class="panel"><h2>Pulau-pulau Indonesia</h2><div class="island-grid">' +
    ISLANDS.map(function (p) {
      return (
        '<button class="island" data-island="' + p.id + '" aria-pressed="false"><strong>' + p.name + "</strong>" +
        '<span>' + p.penduduk.toFixed(2).replace(".", ",") + "% penduduk</span>" +
        '<span>' + p.desa.toFixed(0) + "% tinggal di desa</span></button>"
      );
    }).join("") +
    '</div><div id="island-note" class="island-note" aria-live="polite">Pilih sebuah pulau untuk membaca catatannya.</div></section>' +
    '<section class="panel"><h2>Provinsi terpadat, 2024</h2>' +
    '<p><label for="prov-search">Cari provinsi: </label><input id="prov-search" type="search" placeholder="mis. Jawa Timur" autocomplete="off"></p>' +
    '<table id="prov-table"><thead><tr><th><button class="sort" data-key="name">Provinsi &#8597;</button></th>' +
    '<th><button class="sort" data-key="pulau">Pulau &#8597;</button></th>' +
    '<th><button class="sort" data-key="penduduk">Penduduk (jt) &#8597;</button></th></tr></thead>' +
    "<tbody>" + rows + "</tbody></table>" +
    '<p class="source-line">Sumber: BPS 2024; Dukcapil Kemendagri Semester I 2024. ' +
    "Tiga provinsi terpadat — Jawa Barat (50,35 jt), Jawa Timur (41,71 jt), Jawa Tengah (38,28 jt) — semuanya di Jawa.</p></section>"
  );
}

function danaDesaView() {
  const topic = TOPICS.find(function (t) { return t.id === "dana-desa"; });
  const rows = topic.series.map(function (r) {
    return { label: r.year, value: r.value, display: "Rp" + String(r.value).replace(".", ",") + " T" };
  });
  return (
    "<h1>Dana Desa</h1>" +
    '<p class="lede">Dana Desa adalah transfer APBN langsung ke desa, diatur UU Desa 2014. ' +
    "Satu dekade pertama menyalurkan ±Rp609,7 triliun — dan desa mandiri tumbuh dari 840 menjadi 16.908 desa.</p>" +
    indicatorCards(topic) +
    '<section class="panel"><h2>Pagu Dana Desa 2015–2025 (Rp triliun)</h2>' +
    columnChart(rows) +
    '<p class="source-line">Sumber: Kementerian Keuangan, Ditjen Perimbangan Keuangan 2024.</p></section>' +
    '<section class="panel"><h2>Untuk apa Dana Desa dipakai?</h2><ul class="use-list">' +
    "<li><strong>Pembangunan desa</strong> — jalan desa, jembatan, irigasi, air bersih, dan sanitasi.</li>" +
    "<li><strong>Pemberdayaan masyarakat</strong> — BUMDes, pelatihan, dan usaha ekonomi desa.</li>" +
    "<li><strong>Penanggulangan kemiskinan</strong> — bantuan langsung tunai (BLT) Dana Desa bagi keluarga miskin ekstrem.</li>" +
    "<li><strong>Pemerintahan desa</strong> — operasional pemerintahan dan pelayanan dasar.</li>" +
    "</ul><p>Prioritas penggunaannya ditetapkan tiap tahun lewat Permendes. " +
    "Sejak 2024, sebagian Dana Desa juga diarahkan untuk Koperasi Desa Merah Putih.</p></section>"
  );
}

function sumberView() {
  return (
    "<h1>Sumber &amp; Metode</h1>" +
    '<p class="lede">Setiap angka di situs ini berasal dari publikasi resmi. ' +
    "Tidak ada angka yang ditebak dan tidak ada data yang dimuat dari internet saat situs dibuka.</p>" +
    '<section class="panel"><h2>Daftar pustaka</h2>' +
    SOURCES.map(function (s) {
      return "<h3>" + s.name + "</h3><ul>" + s.items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul>";
    }).join("") +
    "</section>" +
    '<section class="panel"><h2>Metode &amp; catatan</h2><p>' + METHOD_NOTE + "</p>" +
    "<p>Angka kemiskinan memakai Survei Sosial Ekonomi Nasional (Susenas) BPS. " +
    "Garis kemiskinan adalah rupiah minimum per kapita per bulan untuk memenuhi kebutuhan dasar makanan dan non-makanan. " +
    "Dana Desa memakai pagu APBN (PMK), bukan realisasi penyaluran harian. " +
    "Persen penduduk perdesaan per pulau dibulatkan dari BPS 2024.</p></section>" +
    '<section class="panel"><h2>Tentang situs ini</h2><p>Data Desa adalah situs statistik independen berbahasa Indonesia. ' +
    "Situs ini bukan situs resmi BPS atau pemerintah; ia merangkum publikasi resmi agar mudah dibaca. " +
    "Untuk angka terbaru, periksa publikasi sumber yang tercantum di atas.</p></section>"
  );
}

function notFoundView() {
  return (
    "<h1>Halaman tidak ditemukan</h1>" +
    '<p class="lede">Tautan itu tidak mengarah ke halaman situs ini. Coba salah satu halaman berikut.</p>' +
    '<p><a class="button" href="#/">Kembali ke Beranda</a></p>'
  );
}

export function render(route, root) {
  const parts = (route || "#/").split("/");
  let html = "";
  let active = "#/";
  if (route === "#/" || route === "" || route === "#") {
    html = homeView();
  } else if (parts[1] === "indikator") {
    active = "#/indikator";
    html = topicView(parts[2] || "penduduk");
  } else if (parts[1] === "wilayah") {
    active = "#/wilayah";
    html = wilayahView();
  } else if (parts[1] === "dana-desa") {
    active = "#/dana-desa";
    html = danaDesaView();
  } else if (parts[1] === "sumber") {
    active = "#/sumber";
    html = sumberView();
  } else {
    html = notFoundView();
  }
  root.innerHTML = navHtml(active) + '<main class="wrap">' + html + "</main>" +
    '<footer class="site-footer"><div class="wrap"><p><strong>Data Desa</strong> — statistik desa dan perdesaan Indonesia. ' +
    "Angka dari BPS, Kementerian Keuangan, Kemendagri, dan Kemendes; diperbarui " + META.updated + ".</p>" +
    '<p><a href="#/sumber">Sumber &amp; Metode</a> &middot; Situs ini berjalan luring: semua data tersimpan di dalam berkas situs.</p></div></footer>';
  wireInteractions(root);
}

function wireInteractions(root) {
  // Island explorer buttons.
  const note = root.querySelector("#island-note");
  if (note) {
    root.querySelectorAll(".island").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const island = ISLANDS.find(function (p) { return p.id === btn.dataset.island; });
        root.querySelectorAll(".island").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
        btn.setAttribute("aria-pressed", "true");
        note.textContent = island.name + " — " + island.note;
      });
    });
  }
  // Province search + sorting.
  const search = root.querySelector("#prov-search");
  const table = root.querySelector("#prov-table");
  if (search && table) {
    const tbody = table.querySelector("tbody");
    let rows = PROVINCES.slice();
    let sortKey = "penduduk";
    let sortDir = -1;
    function draw() {
      const q = search.value.trim().toLowerCase();
      const filtered = rows.filter(function (p) {
        return !q || p.name.toLowerCase().includes(q) || p.pulau.toLowerCase().includes(q);
      });
      tbody.innerHTML = filtered.map(function (p) {
        return "<tr><td>" + p.name + "</td><td>" + p.pulau + '</td><td class="num">' + p.penduduk.toFixed(2).replace(".", ",") + "</td></tr>";
      }).join("") || '<tr><td colspan="3">Tidak ada provinsi yang cocok dengan pencarian.</td></tr>';
    }
    function sortBy(key) {
      if (sortKey === key) sortDir = -sortDir; else { sortKey = key; sortDir = key === "penduduk" ? -1 : 1; }
      rows.sort(function (a, b) {
        const av = a[key];
        const bv = b[key];
        if (typeof av === "number") return (av - bv) * sortDir;
        return String(av).localeCompare(String(bv), "id") * sortDir;
      });
      draw();
    }
    search.addEventListener("input", draw);
    table.querySelectorAll(".sort").forEach(function (btn) {
      btn.addEventListener("click", function () { sortBy(btn.dataset.key); });
    });
    rows.sort(function (a, b) { return b.penduduk - a.penduduk; });
    draw();
  }
}
