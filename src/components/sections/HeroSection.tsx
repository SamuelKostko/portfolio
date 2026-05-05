"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ROLES = [
  "Arquitecto de Soluciones Full-Stack",
  "Artesano UI/UX",
  "Consultor de Transformación Digital",
  "Ingeniero de Sistemas y Lógica",
  "Especialista en Automatización Técnica",
];

function FlipWords({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <span className="relative inline-block overflow-hidden h-[1.2em] align-middle">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ rotateX: 90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={{ rotateX: -90, opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="inline-block text-neon"
          style={{ transformOrigin: "center bottom", display: "inline-block" }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function GlowButton({
  children,
  href,
}: {
  children: React.ReactNode;
  href?: string;
}) {
  const Tag = href ? "a" : "button";
  return (
    <Tag
      href={href}
      className="group relative inline-flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-sm transition-all duration-300 text-background bg-[#00ff88] hover:bg-[#00ff88]/90 animate-glow-pulse"
      data-cursor-grow
    >
      <span className="relative z-10">{children}</span>
      {/* Outer glow ring */}
      <span className="absolute -inset-1 rounded-full bg-[#00ff88] opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-30 pointer-events-none" />
    </Tag>
  );
}

function OutlineButton({
  children,
  href,
}: {
  children: React.ReactNode;
  href?: string;
}) {
  return (
    <a
      href={href}
      className="group relative inline-flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-sm border border-white/10 text-white/50 hover:text-white hover:border-white/20 transition-all duration-300 bg-white/2 backdrop-blur-sm"
      data-cursor-grow
    >
      <span className="relative z-10">{children}</span>
      <span className="absolute inset-0 rounded-full bg-white opacity-0 transition-opacity duration-300 group-hover:opacity-[0.03]" />
    </a>
  );
}

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl"
      >
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-[rgba(0,255,136,0.25)] bg-[rgba(0,255,136,0.06)] px-4 py-1.5 text-xs font-medium text-[#00ff88]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#00ff88] animate-pulse" />
          Disponible para proyectos de consultoría y full-time
        </motion.div>

        {/* Main headline */}
        <h1 className="mb-4 text-6xl font-black leading-[0.9] tracking-tighter sm:text-9xl">
          <span className="text-shimmer drop-shadow-[0_0_30px_rgba(0,255,136,0.2)]">KOSTKO</span>
          <br />
          <span className="text-white/90">DEVELOPER</span>
        </h1>

        <h2 className="mb-8 text-2xl font-light tracking-[0.2em] text-white/40 sm:text-3xl uppercase">
          <FlipWords words={ROLES} />
        </h2>

        <p className="mx-auto mb-12 max-w-xl text-balance text-lg leading-relaxed text-white/40">
          Transformo ideas en <span className="text-white/80">interfaces excepcionales</span>.
          Especializado en rendimiento crítico y experiencias digitales de alto impacto.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <GlowButton href="#projects">Ver Proyectos</GlowButton>
          <OutlineButton href="#contact">Contacto →</OutlineButton>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[11px] uppercase tracking-widest text-white/25">
            scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="h-5 w-[1px] bg-gradient-to-b from-white/30 to-transparent"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
