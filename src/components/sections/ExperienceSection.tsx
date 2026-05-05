"use client";

import { motion } from "framer-motion";

interface Job {
  company: string;
  role: string;
  period: string;
  description: string;
  achievements: string[];
  current?: boolean;
}

const JOBS: Job[] = [
  {
    company: "Empresa Actual S.L.",
    role: "Senior Frontend Engineer",
    period: "2023 — Presente",
    current: true,
    description:
      "Liderando la arquitectura frontend del producto principal, con +200k usuarios activos mensuales.",
    achievements: [
      "Reduje el bundle size un 42% mediante code splitting y lazy loading estratégico",
      "Implementé un sistema de design tokens que unificó 3 productos",
      "Mentoré a 4 ingenieros mid-level en mejores prácticas de React",
    ],
  },
  {
    company: "Startup XYZ",
    role: "Frontend Engineer",
    period: "2021 — 2023",
    description:
      "Construí el MVP del producto de 0 a 1, desde el diseño de la arquitectura hasta el deploy en producción.",
    achievements: [
      "Lancé el producto en 3 meses con React + Next.js",
      "Integré sistema de pagos con Stripe con cero downtime",
      "Lighthouse score de 97 en producción",
    ],
  },
  {
    company: "Agencia Digital",
    role: "Junior Frontend Developer",
    period: "2019 — 2021",
    description:
      "Desarrollé interfaces para 12+ clientes en sectores de retail, fintech y healthcare.",
    achievements: [
      "Especialización en animaciones CSS y GSAP",
      "Primeros proyectos con accesibilidad WCAG AA",
    ],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="relative z-10 px-6 py-32">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 font-mono text-sm text-[#00ff88]">03. Experience</p>
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Trayectoria
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#00ff88]/50 via-[#00ff88]/20 to-transparent ml-[7px] md:left-1/2 md:-ml-[0.5px]" />

          <div className="space-y-16">
            {JOBS.map((job, i) => (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.1 * i, ease: [0.16, 1, 0.3, 1] }}
                className={`relative pl-8 md:pl-0 md:w-[calc(50%-2rem)] ${
                  i % 2 === 0 ? "md:ml-auto md:pl-8" : "md:mr-auto md:pr-8 md:text-right"
                }`}
              >
                {/* Timeline dot */}
                <div
                  className={`absolute top-1 h-3.5 w-3.5 rounded-full border-2 border-[#00ff88] ${
                    job.current ? "bg-[#00ff88]" : "bg-background"
                  } left-0 md:left-auto ${
                    i % 2 === 0
                      ? "md:-left-[calc(2rem+7px)]"
                      : "md:-right-[calc(2rem+7px)]"
                  }`}
                />

                <div className="rounded-2xl border border-white/8 bg-[rgba(255,255,255,0.03)] p-6 hover:border-white/15 transition-colors duration-300">
                  <div
                    className={`mb-1 flex flex-wrap items-center gap-2 ${i % 2 !== 0 ? "md:justify-end" : ""}`}
                  >
                    <h3 className="font-semibold text-white">{job.role}</h3>
                    {job.current && (
                      <span className="rounded-full border border-[#00ff88]/30 bg-[#00ff88]/8 px-2 py-0.5 text-[10px] font-medium text-[#00ff88]">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="mb-1 text-sm font-medium text-[#00ff88]/80">
                    {job.company}
                  </p>
                  <p className="mb-4 font-mono text-xs text-white/30">
                    {job.period}
                  </p>
                  <p className="mb-4 text-sm leading-relaxed text-white/50">
                    {job.description}
                  </p>
                  <ul
                    className={`space-y-1.5 ${i % 2 !== 0 ? "md:items-end" : ""} flex flex-col`}
                  >
                    {job.achievements.map((a, j) => (
                      <li key={j} className="flex items-start gap-2 text-xs text-white/40">
                        <span className="mt-[5px] h-1 w-1 shrink-0 rounded-full bg-[#00ff88]/50" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
