"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function AnimatedBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 50, damping: 20 });
  const springY = useSpring(my, { stiffness: 50, damping: 20 });
  const blob1X = useTransform(springX, (v) => v * 0.03);
  const blob1Y = useTransform(springY, (v) => v * 0.03);
  const blob2X = useTransform(springX, (v) => v * -0.025);
  const blob2Y = useTransform(springY, (v) => v * -0.025);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      mx.set(e.clientX - rect.left - rect.width / 2);
      my.set(e.clientY - rect.top - rect.height / 2);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const particles = Array.from({ length: 24 });

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle animated grid */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(color-mix(in srgb, var(--border) 90%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--border) 90%, transparent) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 30%, black 40%, transparent 90%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 30%, black 40%, transparent 90%)",
        }}
      />

      {/* Gradient blobs */}
      <motion.div
        style={{ x: blob1X, y: blob1Y }}
        animate={{ scale: [1, 1.15, 1], rotate: [0, 20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 left-[8%] h-[420px] w-[420px] rounded-full bg-accent/25 blur-[110px]"
      />
      <motion.div
        style={{ x: blob2X, y: blob2Y }}
        animate={{ scale: [1, 1.2, 1], rotate: [0, -15, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-[5%] h-[380px] w-[380px] rounded-full bg-accent-soft/20 blur-[110px]"
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-1/3 h-[300px] w-[300px] rounded-full bg-accent/15 blur-[100px]"
      />

      {/* Floating particles */}
      {particles.map((_, i) => {
        const size = 2 + ((i * 7) % 4);
        const left = (i * 41) % 100;
        const delay = (i % 8) * 0.6;
        const duration = 10 + (i % 6) * 2;
        return (
          <motion.span
            key={i}
            className="absolute rounded-full bg-accent-soft/40"
            style={{
              width: size,
              height: size,
              left: `${left}%`,
              top: "100%",
            }}
            animate={{
              y: ["0%", "-120vh"],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration,
              repeat: Infinity,
              delay,
              ease: "linear",
            }}
          />
        );
      })}
    </div>
  );
}
