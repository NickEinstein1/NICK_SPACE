"use client";

import { useEffect, useRef } from "react";
import { buildPortraitCells, type PortraitGrid } from "@/lib/binary-portrait";

interface BinaryPortraitProps {
  id: string;
  imageSrc?: string;
  className?: string;
  autoObserve?: boolean;
  active?: boolean;
}

const BG = "#05060f";
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

export function BinaryPortrait({
  id,
  imageSrc = "/images/portrait-cutout.webp",
  className = "",
  autoObserve = true,
  active,
}: BinaryPortraitProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    const cv = canvasRef.current;
    const lab = labelRef.current;
    if (!el || !cv || !lab) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let disposed = false;
    let imgOk = false;
    let started = false;
    let running = false;
    let rafId = 0;
    let resizeTimer = 0;
    let doneTimer = 0;
    let grid: PortraitGrid | null = null;
    let shown: HTMLCanvasElement | null = null;
    let sg: CanvasRenderingContext2D | null = null;
    let W0 = 0;
    let H0 = 0;
    let cw = 6;
    let chh = 8.5;
    let ptr = 0;
    let T0 = 0;
    let mx = -1000;
    let my = -1000;

    const img = new Image();
    img.src = imageSrc;

    const setFont = (g: CanvasRenderingContext2D) => {
      g.font = `bold ${Math.round(chh * 0.92)}px ui-monospace, Menlo, Consolas, monospace`;
      g.textBaseline = "top";
    };

    const drawCell = (
      g: CanvasRenderingContext2D,
      c: PortraitGrid["cells"][number]
    ) => {
      g.fillStyle = c.c;
      g.fillText(c.g, c.x, c.y);
    };

    const build = () => {
      if (disposed || !imgOk) return false;
      W0 = el.offsetWidth;
      H0 = el.offsetHeight;
      if (!W0 || !H0) return false;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W0 * dpr;
      cv.height = H0 * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cw = Math.max(3.6, W0 / 190);
      chh = cw * 1.42;
      setFont(ctx);

      const Kq = Math.min(10, Math.max(4, Math.ceil((W0 * dpr) / Math.floor(W0 / cw))));
      grid = buildPortraitCells(
        (w, h) => {
          const c = document.createElement("canvas");
          c.width = w;
          c.height = h;
          return c;
        },
        img.naturalWidth,
        img.naturalHeight,
        W0,
        H0,
        cw,
        chh,
        img,
        Kq
      );

      shown = document.createElement("canvas");
      shown.width = W0 * dpr;
      shown.height = H0 * dpr;
      sg = shown.getContext("2d");
      if (!sg) return false;
      sg.setTransform(dpr, 0, 0, dpr, 0, 0);
      setFont(sg);

      ptr = 0;
      T0 = performance.now();
      if (reduce) {
        grid.order.forEach((idx) => drawCell(sg!, grid!.cells[idx]));
        ptr = grid.order.length;
      }
      return true;
    };

    const render = (now: number) => {
      if (disposed || !running || !started || !grid || !shown || !sg) return;
      if (!document.hidden) {
        const T = reduce ? 99 : (now - T0) / 1000;
        const { cells, order } = grid;
        const FL = 1.5;
        const tDone = 5.0;
        const sm = (x: number) => x * x * (3 - 2 * x);

        while (ptr < order.length && cells[order[ptr]].lock <= T) {
          drawCell(sg, cells[order[ptr]]);
          ptr++;
        }

        const fin = sm(clamp((T - tDone) / 1.4));
        if (fin < 0.5 && ptr > 200 && !reduce) {
          const n = Math.ceil(ptr * 0.003);
          for (let k = 0; k < n; k++) {
            const c = cells[order[(Math.random() * ptr) | 0]];
            c.g = c.g === "1" ? "0" : "1";
            sg.clearRect(c.x, c.y, cw + 1, chh + 1);
            drawCell(sg, c);
          }
        }

        ctx.globalAlpha = 1;
        ctx.fillStyle = BG;
        ctx.fillRect(0, 0, W0, H0);

        const ua = Math.max(0.5 * clamp((T - 3) / 2.2), fin);
        if (ua > 0) {
          ctx.globalAlpha = ua;
          ctx.drawImage(grid.src, 0, 0, W0, H0);
        }
        ctx.globalAlpha = 1 - 0.93 * fin;
        ctx.drawImage(shown, 0, 0, W0, H0);

        if (T < tDone && !reduce) {
          for (let k = ptr; k < order.length; k++) {
            const c = cells[order[k]];
            const u = (T - (c.lock - FL)) / FL;
            if (u <= 0) {
              ctx.globalAlpha = 0.28;
              ctx.fillStyle = c.px;
              ctx.fillRect(
                c.sx + Math.sin(T * 1.3 + k) * 3,
                c.sy + Math.cos(T * 1.1 + k) * 3,
                cw,
                chh
              );
              continue;
            }
            const e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
            const dx = c.x - c.sx;
            const dy = c.y - c.sy;
            const L = Math.hypot(dx, dy) || 1;
            const off = c.sw * Math.sin(Math.PI * e) * L * 0.22;
            ctx.globalAlpha = 0.4 + 0.6 * e;
            ctx.fillStyle = c.px;
            ctx.fillRect(
              c.sx + dx * e - (dy / L) * off,
              c.sy + dy * e + (dx / L) * off,
              cw,
              chh
            );
          }
          ctx.globalAlpha = 1;
        }

        if (mx > 0) {
          const R = 9;
          const ci = Math.floor(mx / cw);
          const cj = Math.floor(my / chh);
          for (let j = cj - R; j <= cj + R; j++) {
            for (let i = ci - R; i <= ci + R; i++) {
              if (i < 0 || j < 0 || i >= grid.cols || j >= grid.rows) continue;
              const d = Math.hypot(i - ci, (j - cj) * 1.4);
              if (d > R) continue;
              const c = cells[j * grid.cols + i];
              if (c.lock > T) continue;
              if (fin < 0.3) {
                ctx.fillStyle = BG;
                ctx.fillRect(c.x, c.y, cw + 0.5, chh + 0.5);
              }
              ctx.fillStyle = `rgba(190,255,232,${0.95 * (1 - d / R) + 0.1})`;
              ctx.fillText(Math.random() < 0.5 ? "0" : "1", c.x, c.y);
            }
          }
        }

        lab.textContent =
          fin >= 1
            ? "BITS LOCKED 100% · IMAGE FORMED"
            : `BITS LOCKED ${Math.round((ptr / order.length) * 100)}%`;
      }
      rafId = requestAnimationFrame(render);
    };

    const start = () => {
      if (disposed) return;
      if (!imgOk) return;
      el.classList.remove("on", "done");
      void el.offsetWidth;
      el.classList.add("on");
      if (!build()) return;
      started = true;
      running = true;
      window.clearTimeout(doneTimer);
      doneTimer = window.setTimeout(() => el.classList.add("done"), 900);
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(render);
    };

    const reset = () => {
      started = false;
      running = false;
      cancelAnimationFrame(rafId);
      window.clearTimeout(doneTimer);
      el.classList.remove("on", "done");
    };

    const onLoad = () => {
      imgOk = true;
      if (running || active) start();
    };
    img.addEventListener("load", onLoad);

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mx = ((e.clientX - r.left) * W0) / r.width;
      my = ((e.clientY - r.top) * H0) / r.height;
    };
    const onLeave = () => {
      mx = -1000;
      my = -1000;
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (started && Math.abs(el.offsetWidth - W0) > 2) build();
      }, 250);
    };
    window.addEventListener("resize", onResize);

    // Expose imperative hooks for the space engine's SV arrival trigger
    el.addEventListener("ko-start", () => {
      running = true;
      if (!started) start();
    });
    el.addEventListener("ko-reset", () => reset());

    let io: IntersectionObserver | null = null;
    if (autoObserve) {
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              running = true;
              if (!started) start();
            } else {
              reset();
            }
          }
        },
        { threshold: 0.3 }
      );
      io.observe(el);
    } else if (active) {
      running = true;
      if (img.complete && img.naturalWidth > 0) {
        imgOk = true;
        start();
      }
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimer);
      window.clearTimeout(doneTimer);
      img.removeEventListener("load", onLoad);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      io?.disconnect();
    };
  }, [active, autoObserve, imageSrc]);

  return (
    <div id={id} ref={wrapRef} className={`bart ${className}`.trim()}>
      <canvas ref={canvasRef} />
      <div className="cap2" ref={labelRef} />
    </div>
  );
}
