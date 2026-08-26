"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Reveal — efek fade-in-up ringan berbasis IntersectionObserver.
 *
 * Dipilih dibanding Framer Motion agar bundle tetap kecil dan skor
 * PageSpeed aman: hanya memakai utilitas `transition`, `opacity`,
 * dan `translate-y` bawaan Tailwind yang dijalankan di compositor.
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  /** Delay dalam ms — untuk efek stagger antar elemen. */
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Hormati preferensi aksesibilitas pengguna.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}
