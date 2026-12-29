export interface PortraitCell {
  x: number;
  y: number;
  g: "0" | "1";
  c: string;
  px: string;
  lock: number;
  person: boolean;
  i: number;
  j: number;
  sx: number;
  sy: number;
  sw: number;
}

export interface PortraitGrid {
  src: HTMLCanvasElement;
  cells: PortraitCell[];
  cols: number;
  rows: number;
  order: number[];
}

export function rngFactory(seed: number): () => number {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

export function drawSavannaScene(
  g: CanvasRenderingContext2D,
  w: number,
  h: number
): void {
  let gr = g.createLinearGradient(0, 0, 0, h * 0.72);
  gr.addColorStop(0, "#070a24");
  gr.addColorStop(0.45, "#2a1f62");
  gr.addColorStop(0.8, "#c2523f");
  gr.addColorStop(1, "#ffb25a");
  g.fillStyle = gr;
  g.fillRect(0, 0, w, h);

  const rnd = rngFactory(11);
  g.fillStyle = "rgba(255,255,255,.8)";
  for (let i = 0; i < 70; i++) {
    g.fillRect(rnd() * w, rnd() * h * 0.4, w * 0.002 + 1, w * 0.002 + 1);
  }

  const sx = w * 0.8;
  const sy = h * 0.55;
  const sr = h * 0.12;
  gr = g.createRadialGradient(sx, sy, sr * 0.4, sx, sy, sr * 4.2);
  gr.addColorStop(0, "rgba(255,230,160,.95)");
  gr.addColorStop(0.25, "rgba(255,150,70,.5)");
  gr.addColorStop(1, "rgba(255,100,40,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, w, h);
  g.fillStyle = "#fff1c4";
  g.beginPath();
  g.arc(sx, sy, sr, 0, Math.PI * 2);
  g.fill();

  const hill = (
    base: number,
    amp: number,
    f1: number,
    f2: number,
    ph: number,
    col: string
  ) => {
    g.fillStyle = col;
    g.beginPath();
    g.moveTo(0, h);
    for (let x = 0; x <= w; x += w / 90) {
      g.lineTo(
        x,
        h * base -
          amp * h * (Math.sin((x / w) * f1 + ph) * 0.6 + Math.sin((x / w) * f2 + ph * 2) * 0.4)
      );
    }
    g.lineTo(w, h);
    g.closePath();
    g.fill();
  };

  hill(0.7, 0.07, 5, 11, 1, "#8a3f55");
  hill(0.79, 0.06, 4, 9, 3, "#5a2a5e");
  hill(0.89, 0.05, 3, 8, 5, "#33184f");

  const ax = w * 0.88;
  const ay = h * 0.8;
  g.fillStyle = "#2a1450";
  g.strokeStyle = "#2a1450";
  g.lineCap = "round";
  g.lineWidth = h * 0.022;
  g.beginPath();
  g.moveTo(ax, h);
  g.bezierCurveTo(
    ax - w * 0.01,
    ay + h * 0.1,
    ax + w * 0.02,
    ay - h * 0.02,
    ax - w * 0.01,
    ay - h * 0.12
  );
  g.stroke();

  g.lineWidth = h * 0.012;
  g.beginPath();
  g.moveTo(ax - w * 0.01, ay - h * 0.1);
  g.lineTo(ax - w * 0.08, ay - h * 0.2);
  g.moveTo(ax - w * 0.01, ay - h * 0.1);
  g.lineTo(ax + w * 0.07, ay - h * 0.19);
  g.stroke();

  for (const q of [
    [-0.09, -0.22, 0.1, 0.035],
    [0.08, -0.21, 0.095, 0.032],
    [-0.01, -0.17, 0.13, 0.04],
  ] as const) {
    g.beginPath();
    g.ellipse(ax + w * q[0], ay + h * q[1], w * q[2], h * q[3], 0, 0, Math.PI * 2);
    g.fill();
  }

  g.strokeStyle = "#3a2266";
  g.lineWidth = h * 0.007;
  for (const b of [
    [0.62, 0.28],
    [0.68, 0.22],
    [0.73, 0.3],
    [0.58, 0.2],
  ] as const) {
    const x = w * b[0];
    const y = h * b[1];
    const s = w * 0.012;
    g.beginPath();
    g.moveTo(x - s, y);
    g.quadraticCurveTo(x - s / 2, y - s * 0.8, x, y);
    g.quadraticCurveTo(x + s / 2, y - s * 0.8, x + s, y);
    g.stroke();
  }
}

export function buildPortraitCells(
  mk: (w: number, h: number) => HTMLCanvasElement,
  imgW: number,
  imgH: number,
  w: number,
  h: number,
  cw: number,
  ch: number,
  personImg: HTMLImageElement,
  Kq = 4
): PortraitGrid {
  const cols = Math.floor(w / cw);
  const rows = Math.floor(h / ch);
  const K = Kq;
  const KY = (K * ch) / cw;
  const sw = cols * K;
  const sh = Math.round(rows * KY);
  const src = mk(sw, sh);
  const mask = mk(sw, sh);
  const sg = src.getContext("2d")!;
  const mg = mask.getContext("2d")!;

  drawSavannaScene(sg, sw, sh);

  const ph = sh * 0.97;
  const pw = (ph * imgW) / imgH;
  const px = sw * 0.3 - pw * 0.5;
  const py = sh - ph;
  sg.drawImage(personImg, px, py, pw, ph);
  mg.drawImage(personImg, px, py, pw, ph);

  const small = mk(cols, rows);
  const smask = mk(cols, rows);
  const smallCtx = small.getContext("2d")!;
  smallCtx.imageSmoothingQuality = "high";
  smallCtx.drawImage(src, 0, 0, cols, rows);
  const smaskCtx = smask.getContext("2d")!;
  smaskCtx.drawImage(mask, 0, 0, cols, rows);

  const d = smallCtx.getImageData(0, 0, cols, rows).data;
  const m = smaskCtx.getImageData(0, 0, cols, rows).data;
  const rnd = rngFactory(5);
  const cells: PortraitCell[] = [];
  const fx = (px + pw * 0.5) / K;
  const fy = (py + ph * 0.3) / KY;

  const pl: number[] = [];
  for (let k = 0; k < cols * rows; k++) {
    if (m[k * 4 + 3] > 127) {
      pl.push((0.2126 * d[k * 4] + 0.7152 * d[k * 4 + 1] + 0.0722 * d[k * 4 + 2]) / 255);
    }
  }
  pl.sort((x, y) => x - y);
  const lo = pl[Math.floor(pl.length * 0.04)] || 0;
  const hi = pl[Math.floor(pl.length * 0.72)] || 1;

  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const k = (j * cols + i) * 4;
      const r = d[k];
      const g = d[k + 1];
      const b = d[k + 2];
      const pa = m[k + 3] / 255;
      const L = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      const person = pa > 0.5;
      let L2: number;
      let f: number;
      let al: number;

      if (person) {
        L2 = Math.min(1, Math.max(0, (L - lo) / (hi - lo || 1)));
        f = Math.min(4, (0.3 + 0.7 * L2) / Math.max(L, 0.06));
        al = 0.12 + 0.88 * Math.pow(L2, 0.9);
      } else {
        L2 = Math.pow(L, 0.6) * 0.9 + 0.08;
        f = Math.min(2.4, L2 / Math.max(L, 0.05));
        al = 0.14 + 0.34 * L2;
      }

      let cr = Math.min(255, r * f);
      let cg = Math.min(255, g * f);
      let cb = Math.min(255, b * f);
      if (person && L < 0.2) {
        cr = cr * 0.5 + 20;
        cg = cg * 0.5 + 85;
        cb = cb * 0.5 + 65;
        al = Math.max(al, 0.28);
      }

      const one = person ? (L > 0.4 ? rnd() < 0.92 : rnd() < 0.08) : rnd() < 0.5;
      const dist = Math.hypot(i - fx, (j - fy) * 1.4) / cols;
      const lock = person
        ? 1.0 + dist * 3.6 + rnd() * 0.5
        : 2.0 + (i / cols) * 1.5 + (1 - j / rows) * 0.8 + rnd() * 0.5;

      cells.push({
        x: i * cw,
        y: j * ch,
        g: one ? "1" : "0",
        c: `rgba(${cr | 0},${cg | 0},${cb | 0},${al.toFixed(2)})`,
        px: `rgb(${r},${g},${b})`,
        lock,
        person,
        i,
        j,
        sx: (-0.15 + Math.random() * 1.3) * w,
        sy: (-0.15 + Math.random() * 1.3) * h,
        sw: Math.random() < 0.5 ? -1 : 1,
      });
    }
  }

  return {
    src,
    cells,
    cols,
    rows,
    order: cells.map((_, i) => i).sort((a, b) => cells[a].lock - cells[b].lock),
  };
}
