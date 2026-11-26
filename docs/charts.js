// AngkaNusa — grafik SVG buatan tangan, tanpa pustaka luar.
// Semua grafik digambar dari data.js, jadi angkanya selalu sama dengan tabel.

const GREEN = "#0a6b4a";
const GREEN_SOFT = "#7fbfa4";
const RED = "#b3382e";
const INK = "#14261f";
const GRID = "#e7e1d5";

function fmt(value, decimals = 2) {
  return value.toFixed(decimals).replace(".", ",");
}

function svgOpen(width, height, label) {
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">`;
}

// Grafik batang tegak; nilai negatif digambar ke bawah dari garis nol.
export function barChart(series, options = {}) {
  const width = options.width ?? 560;
  const height = options.height ?? 260;
  const padL = 44;
  const padR = 12;
  const padT = 28;
  const padB = 30;
  const values = series.map((d) => d.value);
  const top = Math.max(0, ...values);
  const bottom = Math.min(0, ...values);
  const span = top - bottom || 1;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const zeroY = padT + (top / span) * innerH;
  const slot = innerW / series.length;
  const barW = Math.min(46, slot * 0.58);

  let out = svgOpen(width, height, options.label ?? "Grafik batang");
  // Garis grid dan label sumbu kiri.
  const ticks = 4;
  for (let i = 0; i <= ticks; i++) {
    const v = bottom + (span * i) / ticks;
    const y = padT + innerH - ((v - bottom) / span) * innerH;
    out += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="${GRID}" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#6b7280">${fmt(v, 1)}</text>`;
  }
  out += `<line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${width - padR}" y2="${zeroY.toFixed(1)}" stroke="${INK}" stroke-width="1.2"/>`;
  series.forEach((d, i) => {
    const x = padL + slot * i + (slot - barW) / 2;
    const y = d.value >= 0 ? padT + ((top - d.value) / span) * innerH : zeroY;
    const h = Math.abs(d.value / span) * innerH;
    const color = d.value >= 0 ? GREEN : RED;
    out += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(h, 1.5).toFixed(1)}" rx="3" fill="${color}"/>`;
    // Nilai batang negatif diletakkan di atas garis nol (tepat di atas batangnya),
    // supaya tidak bertabrakan dengan label tahun di bawah.
    const labelY = d.value >= 0 ? y - 7 : zeroY - 7;
    out += `<text x="${(x + barW / 2).toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" font-size="12" font-weight="600" fill="${INK}">${fmt(d.value)}</text>`;
    out += `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#6b7280">${d.year}</text>`;
  });
  return out + "</svg>";
}

// Grafik garis dengan titik dan label nilai.
export function lineChart(series, options = {}) {
  const width = options.width ?? 560;
  const height = options.height ?? 260;
  const padL = 44;
  const padR = 18;
  const padT = 28;
  const padB = 30;
  const values = series.map((d) => d.value);
  let top = Math.max(...values);
  let bottom = Math.min(...values);
  const pad = (top - bottom) * 0.25 || 1;
  top += pad;
  bottom -= pad;
  const span = top - bottom;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const point = (d, i) => ({
    x: padL + (innerW * i) / (series.length - 1),
    y: padT + ((top - d.value) / span) * innerH,
  });

  let out = svgOpen(width, height, options.label ?? "Grafik garis");
  const ticks = 4;
  for (let i = 0; i <= ticks; i++) {
    const v = bottom + (span * i) / ticks;
    const y = padT + innerH - ((v - bottom) / span) * innerH;
    out += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="${GRID}" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#6b7280">${fmt(v, 1)}</text>`;
  }
  const path = series.map((d, i) => `${i === 0 ? "M" : "L"}${point(d, i).x.toFixed(1)},${point(d, i).y.toFixed(1)}`).join(" ");
  out += `<path d="${path}" fill="none" stroke="${GREEN}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  series.forEach((d, i) => {
    const p = point(d, i);
    out += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="#fff" stroke="${GREEN}" stroke-width="2.5"/>`;
    out += `<text x="${p.x.toFixed(1)}" y="${(p.y - 10).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="600" fill="${INK}">${fmt(d.value)}</text>`;
    out += `<text x="${p.x.toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#6b7280">${d.year}</text>`;
  });
  return out + "</svg>";
}

// Grafik batang horizontal dengan label nama di kiri dan nilai di kanan.
export function hbarChart(items, options = {}) {
  const width = options.width ?? 560;
  const rowH = options.rowHeight ?? 34;
  const padL = options.labelWidth ?? 210;
  const padR = 56;
  const padT = 8;
  const height = padT + items.length * rowH + 8;
  const max = Math.max(...items.map((d) => d.value));
  const innerW = width - padL - padR;

  let out = svgOpen(width, height, options.label ?? "Grafik batang horizontal");
  items.forEach((d, i) => {
    const y = padT + i * rowH;
    const barW = Math.max(2, (d.value / max) * innerW);
    out += `<text x="${padL - 10}" y="${y + 19}" text-anchor="end" font-size="12" fill="${INK}">${d.name}</text>`;
    out += `<rect x="${padL}" y="${y + 6}" width="${barW.toFixed(1)}" height="16" rx="3" fill="${i === 0 ? GREEN : GREEN_SOFT}"/>`;
    out += `<text x="${(padL + barW + 8).toFixed(1)}" y="${y + 19}" font-size="12" font-weight="600" fill="${INK}">${d.value.toFixed(1).replace(".", ",")}${options.suffix ?? ""}</text>`;
  });
  return out + "</svg>";
}
