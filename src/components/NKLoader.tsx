"use client";

import { useEffect, useRef, useState } from "react";
import { NKLogo } from "@/components/NKLogo";

const DISPLAY_MS = 2300;
const EXIT_MS = 650;

function drawKenyaFlagFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number
) {
  // Draw an oversized offscreen flag canvas once per size, then slice-wave it smoothly
  ctx.clearRect(0, 0, w, h);

  const strips = Math.min(180, Math.max(80, Math.floor(w / 8)));
  const sw = w / strips;
  const amp = Math.min(28, h * 0.032);
  const padY = amp * 1.9;
  const fh = h + padY * 2;

  for (let i = 0; i < strips; i++) {
    const u = i / strips;
    const x = i * sw;
    const wave =
      Math.sin(u * 6.5 - t * 2.2) * amp +
      Math.sin(u * 13.0 - t * 3.4) * (amp * 0.28);
    const slope =
      Math.cos(u * 6.5 - t * 2.2) * 0.14 +
      Math.cos(u * 13.0 - t * 3.4) * 0.06;
    const top = -padY + wave;

    // Official Kenyan flag stripe ratios: 6 : 1 : 6 : 1 : 6 (total = 20)
    const unit = fh / 20;
    const y0 = top;
    const y1 = y0 + unit * 6; // Black
    const y2 = y1 + unit * 1; // White
    const y3 = y2 + unit * 6; // Red
    const y4 = y3 + unit * 1; // White
    const y5 = y4 + unit * 6; // Green

    const stripW = sw + 1.2;

    ctx.fillStyle = "#08090c";
    ctx.fillRect(x, y0, stripW, y1 - y0 + 0.5);

    ctx.fillStyle = "#f7f9fc";
    ctx.fillRect(x, y1, stripW, y2 - y1 + 0.5);

    ctx.fillStyle = "#bb0000";
    ctx.fillRect(x, y2, stripW, y3 - y2 + 0.5);

    ctx.fillStyle = "#f7f9fc";
    ctx.fillRect(x, y3, stripW, y4 - y3 + 0.5);

    ctx.fillStyle = "#006600";
    ctx.fillRect(x, y4, stripW, y5 - y4 + 1);

    // Cloth shading (highlights on wave crests, shadows in troughs)
    if (slope > 0) {
      ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.2, slope * 0.85)})`;
    } else {
      ctx.fillStyle = `rgba(0, 0, 0, ${Math.min(0.36, -slope * 1.45)})`;
    }
    ctx.fillRect(x, y0, stripW, fh);
  }

  // Maasai shield & crossed spears waving subtly at center behind the NK rocket
  const uMid = 0.5;
  const midWave =
    Math.sin(uMid * 6.5 - t * 2.2) * amp +
    Math.sin(uMid * 13.0 - t * 3.4) * (amp * 0.28);
  const cx = w / 2;
  const cy = h / 2 + midWave * 0.65;
  const sr = Math.min(w, h) * 0.27;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.cos(uMid * 6.5 - t * 2.2) * 0.045);
  ctx.globalAlpha = 0.34;

  // Crossed spears
  ctx.strokeStyle = "#f8fafc";
  ctx.lineWidth = Math.max(2.5, sr * 0.045);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-sr * 0.72, sr * 0.92);
  ctx.lineTo(sr * 0.72, -sr * 0.92);
  ctx.moveTo(sr * 0.72, sr * 0.92);
  ctx.lineTo(-sr * 0.72, -sr * 0.92);
  ctx.stroke();

  // Spear tips
  const tip = (tx: number, ty: number, ang: number) => {
    ctx.save();
    ctx.translate(tx, ty);
    ctx.rotate(ang);
    ctx.fillStyle = "#f8fafc";
    ctx.beginPath();
    ctx.moveTo(0, -sr * 0.22);
    ctx.lineTo(sr * 0.08, 0);
    ctx.lineTo(0, sr * 0.06);
    ctx.lineTo(-sr * 0.08, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };
  tip(sr * 0.72, -sr * 0.92, Math.PI * 0.21);
  tip(-sr * 0.72, -sr * 0.92, -Math.PI * 0.21);

  // Shield silhouette
  ctx.fillStyle = "#bb0000";
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = Math.max(2, sr * 0.032);
  ctx.beginPath();
  ctx.moveTo(0, -sr * 0.88);
  ctx.bezierCurveTo(sr * 0.56, -sr * 0.52, sr * 0.56, sr * 0.52, 0, sr * 0.88);
  ctx.bezierCurveTo(-sr * 0.56, sr * 0.52, -sr * 0.56, -sr * 0.52, 0, -sr * 0.88);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Black inner side panels on shield
  ctx.fillStyle = "#08090c";
  ctx.beginPath();
  ctx.ellipse(-sr * 0.29, 0, sr * 0.14, sr * 0.44, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(sr * 0.29, 0, sr * 0.14, sr * 0.44, 0, 0, Math.PI * 2);
  ctx.fill();

  // White central spine
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.ellipse(0, 0, sr * 0.055, sr * 0.78, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  // Deep radial vignette for crisp contrast behind the NK Rocket logo
  const vig = ctx.createRadialGradient(
    w / 2,
    h / 2,
    Math.min(w, h) * 0.14,
    w / 2,
    h / 2,
    Math.max(w, h) * 0.72
  );
  vig.addColorStop(0, "rgba(2, 4, 14, 0.34)");
  vig.addColorStop(0.55, "rgba(2, 4, 14, 0.54)");
  vig.addColorStop(1, "rgba(2, 3, 10, 0.86)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);
}

export function NKLoader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<"loading" | "leaving" | "done">("loading");

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let w = 0;
    let h = 0;

    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fit();
    window.addEventListener("resize", fit);

    const start = performance.now();
    const tick = (now: number) => {
      const t = reduce ? 0.4 : (now - start) / 1000;
      drawKenyaFlagFrame(ctx, w, h, t);
      if (!reduce) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    const leaveDelay = reduce ? 800 : DISPLAY_MS;
    const tLeave = window.setTimeout(() => setPhase("leaving"), leaveDelay);
    const tDone = window.setTimeout(() => setPhase("done"), leaveDelay + EXIT_MS);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", fit);
      window.clearTimeout(tLeave);
      window.clearTimeout(tDone);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`nk-loader ${phase === "leaving" ? "nk-loader--exit" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Nick Karanu portfolio"
    >
      <canvas ref={canvasRef} className="nk-loader__flag" aria-hidden="true" />
      <div className="nk-loader__content">
        <div className={`nk-loader__rocket ${phase === "leaving" ? "nk-loader__rocket--launch" : ""}`}>
          <NKLogo size={108} animated />
        </div>
        <div className="nk-loader__brand">NICK KARANU</div>
        <div className="nk-loader__sub">SILICON × INTELLIGENCE</div>
        <div className="nk-loader__track" aria-hidden="true">
          <div className="nk-loader__bar" />
        </div>
      </div>
    </div>
  );
}
