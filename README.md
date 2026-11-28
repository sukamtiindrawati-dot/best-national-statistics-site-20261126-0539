# Data Desa — Statistik Desa & Perdesaan Indonesia

[![Best National Statistics Site](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/sukamtiindrawati-dot/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/sukamtiindrawati-dot/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

Situs statistik nasional tentang **Indonesia, dilihat dari desa**: 43,6% penduduk Indonesia tinggal di perdesaan, di 75.259 desa. Situs ini mengumpulkan angka resmi tentang penduduk desa, kemiskinan kota vs desa, pertanian dan pangan, Dana Desa, serta pendidikan — setiap angka disertai sumber dan tahunnya.

## Yang ada di situs

- **Beranda** — enam angka utama (penduduk 281,6 jt, perdesaan 43,6%, 75.259 desa, kemiskinan desa 11,34%, Dana Desa Rp71 T, padi 53,14 jt ton) plus grafik pangsa perdesaan per pulau.
- **Indikator** — lima topik (Penduduk & Desa, Kemiskinan, Pertanian & Pangan, Dana Desa, Pendidikan) dengan kartu indikator, grafik batang SVG, dan deret waktu kemiskinan serta Dana Desa 2015–2025.
- **Wilayah** — penjelajah pulau (klik pulau untuk membaca catatannya) dan tabel provinsi yang bisa dicari dan diurutkan.
- **Dana Desa** — halaman khusus: pagu 2015–2025, desa mandiri, dan penggunaan dana.
- **Sumber & Metode** — daftar pustaka lengkap (BPS, Kementerian Keuangan, Kemendagri, Kemendes) dan catatan metode.

## Cara menjalankan

Situs statis, tanpa build step, tanpa permintaan jaringan saat dibuka:

```sh
node serve.ts        # sajikan app/ di http://localhost:8080
```

Buka `app/index.html` di desktop Chrome atau di ponsel; semua data tersimpan di `app/data.js`.

## Penyerahan

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke direktori output dan menulis `dossier.json` dengan `vendor/makefun-frontend.ts` (salinan kit, tidak diubah).

## Data

Angka berasal dari publikasi resmi — BPS (Profil Kemiskinan Maret & September 2024, Statistik Potensi Desa 2024, Indikator Pertanian 2024), Kementerian Keuangan (PMK 146/2023, PMK 145/2024), Dukcapil Kemendagri (Semester I 2024), dan Kemendes (Indeks Desa Membangun 2024). Rincian lengkap ada di halaman Sumber & Metode. Situs ini bukan situs resmi pemerintah.

## Lisensi

MIT — lihat `LICENSE`.
