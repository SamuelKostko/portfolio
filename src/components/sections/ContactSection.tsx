"use client";

import { motion } from "framer-motion";

const LINKS = [
  { label: "Email", value: "kostkodeveloper@gmail.com", href: "mailto:kostkodeveloper@gmail.com" },
  { label: "Whatsapp", value: "+58 412 358 0995", href: "https://wa.me/584123580995" },
];

export function ContactSection() {
  return (
    <section id="contact" className="relative z-10 px-6 py-32 pb-48">
      <div className="mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-3 font-mono text-xs tracking-widest text-[#00ff88]/60">04. CONTACTO</p>
          <h2 className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-6xl text-shimmer inline-block">
            Hablemos
          </h2>
          <p className="mx-auto mb-16 max-w-lg text-lg leading-relaxed text-white/40">
            Abierto a nuevas oportunidades, proyectos freelance o simplemente
            una buena conversación sobre tecnología.
          </p>

          {/* Links grid */}
          <div className="mb-12 grid grid-cols-2 gap-4 sm:grid-cols-2">
            {LINKS.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="group rounded-xl border border-white/8 bg-[rgba(255,255,255,0.03)] p-4 text-left transition-all duration-300 hover:border-[#00ff88]/30 hover:bg-[rgba(0,255,136,0.04)]"
                data-cursor-grow
              >
                <p className="mb-1 text-[10px] font-bold tracking-widest uppercase text-white/20 group-hover:text-[#00ff88]/40 transition-colors">{link.label}</p>
                <p className="break-all text-sm text-white/50 group-hover:text-white/90 transition-colors">
                  {link.value}
                </p>
              </motion.a>
            ))}
          </div>

          {/* Main CTA */}
          <motion.a
            href="https://wa.me/584123580995"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="group relative inline-flex items-center gap-3 rounded-full bg-[#00ff88] px-10 py-4 text-base font-semibold text-background transition-all duration-300 hover:bg-[#00ff88]/90 animate-glow-pulse"
            data-cursor-grow
          >
            Enviar mensaje
            <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            <span className="absolute -inset-1 rounded-full bg-[#00ff88] opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-20 pointer-events-none" />
          </motion.a>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center">
        <p className="font-mono text-xs text-white/20">
          Construido con Next.js + Framer Motion — {new Date().getFullYear()}
        </p>
      </div>
    </section>
  );
}
