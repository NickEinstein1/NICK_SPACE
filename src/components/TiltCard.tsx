"use client";

import Link from "next/link";
import { useCallback, useRef, type MouseEvent, type ReactNode } from "react";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  href?: string;
}

export function TiltCard({ children, className = "", href }: TiltCardProps) {
  const ref = useRef<HTMLElement | null>(null);

  const handleMove = useCallback((e: MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateZ(10px)`;
  }, []);

  const handleLeave = useCallback(() => {
    if (ref.current) {
      ref.current.style.transform = "";
    }
  }, []);

  if (href) {
    return (
      <Link
        href={href}
        ref={(node) => {
          ref.current = node;
        }}
        className={`card ${className}`.trim()}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        {children}
      </Link>
    );
  }

  return (
    <div
      ref={(node) => {
        ref.current = node;
      }}
      className={`card ${className}`.trim()}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </div>
  );
}
