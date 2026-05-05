"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { motion } from "framer-motion";
import type { Project } from "@/types";

const PROJECTS: Project[] = [
  {
    id: "tam-cargo",
    title: "TAM Cargo — Web Corporativa",
    description:
      "Sitio corporativo para soluciones logísticas 360° (marítimo, aéreo, consolidación y gestión aduanera), orientado a captación de leads con CTAs de cotización y contacto directo.",
    tags: ["Web corporativa", "UX", "Conversión", "SEO"],
    span: "feature",
    year: "2026",
    status: "live",
    link: "/projects/tam-cargo",
  },
  {
    id: "colorsxxi",
    title: "COLORS XXI — Publicidad Exterior DOOH",
    description:
      "Landing comercial para publicidad exterior en Caracas (circuitos, ubicaciones y servicios), con enfoque visual de alto impacto y secciones de galerías/formatos para cotización rápida.",
    tags: ["Landing", "Branding", "Contenido", "Performance"],
    span: "col",
    year: "2026",
    status: "live",
    link: "/projects/colorsxxi",
  },
  {
    id: "innovando",
    title: "Innovando — Publicidad Exterior",
    description:
      "Sitio comercial de publicidad exterior en Venezuela con enfoque en formatos de alto alcance (vallas, banderolas, galerías y pantallas LED) y CTA directo a exploración/cotización.",
    tags: ["Landing", "Publicidad exterior", "Galería", "Conversión"],
    span: "col",
    year: "2026",
    status: "live",
    link: "/projects/innovando-sigma",
  },
];

const STATUS_STYLES: Record<string, string> = {
  live: "text-[#00ff88] border-[#00ff88]/30 bg-[#00ff88]/8",
  wip: "text-amber-400 border-amber-400/30 bg-amber-400/8",
  archived: "text-white/30 border-white/10 bg-white/5",
};

function BentoCard({ project, delay }: { project: Project; delay: number }) {
  const isFeature = project.span === "feature";
  const isCol = project.span === "col";
  const isRow = project.span === "row";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative rounded-2xl border border-white/8 bg-[rgba(255,255,255,0.03)] p-6 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:border-white/15 hover:bg-[rgba(255,255,255,0.05)] ${
        isFeature ? "md:col-span-2 md:row-span-2 p-8" : ""
      } ${isCol ? "md:col-span-1" : ""} ${isRow ? "md:col-span-2" : ""}`}
      data-cursor-grow
    >
      {/* Border beam on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <BorderBeam size={300} duration={8} />
      </div>

      <div className="relative z-10 flex h-full flex-col">
        {/* Header */}
        <div className="mb-4 flex items-start justify-between gap-4">
          <h3
            className={`font-semibold text-white/90 ${isFeature ? "text-2xl" : "text-lg"}`}
          >
            {project.title}
          </h3>
          <div className="flex shrink-0 items-center gap-2">
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${STATUS_STYLES[project.status]}`}
            >
              {project.status === "live" && (
                <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
              )}
              {project.status === "live" ? "En vivo" : project.status === "wip" ? "En desarrollo" : "Archivado"}
            </span>
          </div>
        </div>

        <p
          className={`text-white/45 leading-relaxed ${isFeature ? "text-base" : "text-sm"}`}
        >
          {project.description}
        </p>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/5 bg-white/5 px-3 py-1 text-[10px] font-medium text-white/40 group-hover:text-white/70 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-auto pt-6 flex items-center justify-between">
          <span className="font-mono text-xs text-white/25">{project.year}</span>
          {project.link && (
            <a
              href={project.link}
              className="text-xs font-medium text-[#00ff88]/70 hover:text-[#00ff88] transition-colors duration-200"
            >
              Ver proyecto →
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const titleRef = useScrollReveal<HTMLDivElement>();

  return (
    <section id="projects" className="relative z-10 px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <div ref={titleRef} className="mb-16 text-center">
          <p className="mb-3 font-mono text-xs tracking-widest text-[#00ff88]/60">02. PROYECTOS</p>
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-6xl text-shimmer inline-block">
            Trabajos Seleccionados
          </h2>
          <p className="mt-4 text-white/45">
            Una selección de proyectos que definen mi forma de construir.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <BentoCard key={project.id} project={project} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}
