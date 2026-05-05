"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Inicio", href: "/#hero" },
  { label: "Proyectos", href: "/#projects" },
  { label: "Stack", href: "/#stack" },
  { label: "Contacto", href: "/#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 flex justify-center px-6 py-4 transition-all duration-300 ${
        scrolled
          ? "bg-[rgba(7,7,7,0.85)] backdrop-blur-md border-b border-white/5"
          : ""
      }`}
    >
      <nav className="flex items-center gap-1">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setActive(link.label.toLowerCase())}
            className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-full ${
              active === link.label.toLowerCase()
                ? "text-[#00ff88]"
                : "text-white/50 hover:text-white/90"
            }`}
            data-cursor-grow
          >
            {active === link.label.toLowerCase() && (
              <motion.span
                layoutId="nav-pill"
                className="absolute inset-0 rounded-full bg-[rgba(0,255,136,0.08)] border border-[rgba(0,255,136,0.2)]"
                transition={{ type: "spring", stiffness: 380, damping: 36 }}
              />
            )}
            <span className="relative z-10">{link.label}</span>
          </a>
        ))}
      </nav>
    </motion.header>
  );
}
