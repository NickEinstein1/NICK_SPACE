"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface DeepSpaceGLProps {
  accent?: "cy" | "vi" | "or";
}

const ACCENT_HEX = {
  cy: 0x4df3ff,
  vi: 0xa56bff,
  or: 0xff8a3d,
};

export function DeepSpaceGL({ accent = "cy" }: DeepSpaceGLProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 1.8, 7.5);
    camera.lookAt(0, 0, 0);

    const count = 4200;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const inner = new THREE.Color(ACCENT_HEX[accent]);
    const outer = new THREE.Color(accent === "vi" ? 0x4df3ff : 0xa56bff);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const radius = Math.pow(Math.random(), 0.72) * 8.5;
      const arm = (i % 4) * ((Math.PI * 2) / 4);
      const spin = radius * 0.9;
      const spread = (Math.random() - 0.5) * (0.28 + radius * 0.14);
      positions[i3] = Math.cos(arm + spin) * radius + spread;
      positions[i3 + 1] = (Math.random() - 0.5) * (0.22 + radius * 0.08);
      positions[i3 + 2] = Math.sin(arm + spin) * radius + spread;

      const c = inner.clone().lerp(outer, radius / 8.5);
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const galaxy = new THREE.Points(geo, mat);
    galaxy.rotation.x = 0.28;
    scene.add(galaxy);

    let pointerX = 0;
    let pointerY = 0;
    const onMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 0.8;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 0.4;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (document.hidden) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      if (!reduce) {
        galaxy.rotation.y += dt * 0.09;
      }
      camera.position.x += (pointerX - camera.position.x) * 0.04;
      camera.position.y += (1.8 - pointerY - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [accent]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-70"
    />
  );
}
