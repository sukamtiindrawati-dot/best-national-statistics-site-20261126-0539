// charts.js — menggambar grafik batang SVG tanpa pustaka luar.
// Semua grafik dibuat dari data lokal; tidak ada permintaan jaringan.

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Grafik batang horizontal: [{label, value, suffix, color?}]
export function barChart(rows, options) {
  const opts = options || {};
  const max = Math.max.apply(
    null,
    rows.map(function (r) { return r.value; }).concat([1]),
  );
  const width = opts.width || 640;
  const barH = 26;
  const gap = 10;
  const labelW = opts.labelWidth || 150;
  const height = rows.length * (barH + gap) + 8;
  const trackW = width - labelW - 64;
  let parts = [];
  parts.push('<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="Grafik batang">');
  rows.forEach(function (row, i) {
    const y = 8 + i * (barH + gap);
    const w = Math.max(2, Math.round((row.value / max) * trackW));
    const fill = row.color || (i % 2 === 0 ? "#2e7d32" : "#558b2f");
    parts.push(
      '<text x="0" y="' + (y + 17) + '" class="chart-label">' + esc(row.label) + "</text>" +
      '<rect x="' + labelW + '" y="' + y + '" width="' + trackW + '" height="' + barH + '" rx="4" class="chart-track"/>' +
      '<rect x="' + labelW + '" y="' + y + '" width="' + w + '" height="' + barH + '" rx="4" fill="' + fill + '">' +
      '<title>' + esc(row.label) + ": " + esc(row.display || row.value) + "</title></rect>" +
      '<text x="' + (labelW + w + 8) + '" y="' + (y + 17) + '" class="chart-value">' + esc(row.display || String(row.value)) + "</text>",
    );
  });
  parts.push("</svg>");
  return parts.join("");
}

// Grafik batang vertikal sederhana untuk deret waktu: [{label, value}]
export function columnChart(rows, options) {
  const opts = options || {};
  const max = Math.max.apply(
    null,
    rows.map(function (r) { return r.value; }).concat([1]),
  );
  const width = opts.width || 640;
  const height = opts.height || 240;
  const padBottom = 26;
  const padTop = 26;
  const slot = width / rows.length;
  const barW = Math.min(44, slot * 0.55);
  let parts = [];
  parts.push('<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="Grafik kolom">');
  rows.forEach(function (row, i) {
    const h = Math.max(3, Math.round(((row.value / max) * (height - padTop - padBottom))));
    const x = Math.round(i * slot + (slot - barW) / 2);
    const y = height - padBottom - h;
    parts.push(
      '<rect x="' + x + '" y="' + y + '" width="' + barW + '" height="' + h + '" rx="4" fill="#2e7d32">' +
      '<title>' + esc(row.label) + ": " + esc(row.display || row.value) + "</title></rect>" +
      '<text x="' + Math.round(x + barW / 2) + '" y="' + (y - 6) + '" text-anchor="middle" class="chart-value">' + esc(row.display || String(row.value)) + "</text>" +
      '<text x="' + Math.round(x + barW / 2) + '" y="' + (height - 8) + '" text-anchor="middle" class="chart-label">' + esc(row.label) + "</text>",
    );
  });
  parts.push("</svg>");
  return parts.join("");
}

// Grafik batang berkelompok kota vs desa untuk deret kemiskinan.
export function groupedChart(series) {
  const width = 640;
  const height = 260;
  const padBottom = 30;
  const padTop = 30;
  const max = 14;
  const slot = width / series.length;
  const barW = 52;
  let parts = [];
  parts.push('<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="Grafik kemiskinan kota dan desa">');
  series.forEach(function (row, i) {
    const cx = Math.round(i * slot + slot / 2);
    const hKota = Math.round((row.kota / max) * (height - padTop - padBottom));
    const hDesa = Math.round((row.desa / max) * (height - padTop - padBottom));
    const yKota = height - padBottom - hKota;
    const yDesa = height - padBottom - hDesa;
    parts.push(
      '<rect x="' + (cx - barW - 4) + '" y="' + yKota + '" width="' + barW + '" height="' + hKota + '" rx="4" fill="#8d6e63"><title>Kota ' + esc(row.year) + ": " + row.kota + '%</title></rect>' +
      '<rect x="' + (cx + 4) + '" y="' + yDesa + '" width="' + barW + '" height="' + hDesa + '" rx="4" fill="#2e7d32"><title>Desa ' + esc(row.year) + ": " + row.desa + '%</title></rect>' +
      '<text x="' + (cx - barW / 2 - 4) + '" y="' + (yKota - 6) + '" text-anchor="middle" class="chart-value">' + row.kota + "%</text>" +
      '<text x="' + (cx + barW / 2 + 4) + '" y="' + (yDesa - 6) + '" text-anchor="middle" class="chart-value">' + row.desa + "%</text>" +
      '<text x="' + cx + '" y="' + (height - 10) + '" text-anchor="middle" class="chart-label">' + esc(row.year) + "</text>",
    );
  });
  parts.push(
    '<g class="chart-legend"><rect x="180" y="6" width="12" height="12" fill="#8d6e63"/><text x="198" y="16">Perkotaan</text>' +
    '<rect x="300" y="6" width="12" height="12" fill="#2e7d32"/><text x="318" y="16">Perdesaan</text></g>',
  );
  parts.push("</svg>");
  return parts.join("");
}
