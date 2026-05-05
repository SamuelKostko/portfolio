"use client";

import { motion } from "framer-motion";

interface Technology {
  name: string;
  category: "core" | "tooling" | "backend" | "database" | "business_logic";
  proficiency: number; // 1-5
}

const TECHNOLOGIES: Technology[] = [
  // Frontend & Core
  { name: "Angular", category: "core", proficiency: 5 },
  { name: "TypeScript", category: "core", proficiency: 5 },
  { name: "PWA (Aplicaciones Web Progresivas)", category: "core", proficiency: 5 },
  { name: "Tailwind CSS", category: "core", proficiency: 5 },
  { name: "Framer Motion", category: "core", proficiency: 4 },
  { name: "Node.js", category: "core", proficiency: 4 },

  // Backend & Languages
  { name: "Python", category: "backend", proficiency: 4 },
  { name: "PHP", category: "backend", proficiency: 4 },
  { name: "C++", category: "backend", proficiency: 3 },
  { name: "Express.js", category: "backend", proficiency: 4 },
  { name: "Firebase Auth/Functions", category: "backend", proficiency: 4 },

  // Persistence & Data
  { name: "SQL Server", category: "database", proficiency: 5 },
  { name: "MySQL / MariaDB", category: "database", proficiency: 4 },
  { name: "Firebase Realtime DB", category: "database", proficiency: 5 },

  // Tooling & Dev
  { name: "Vite", category: "tooling", proficiency: 5 },
  { name: "Git / GitHub", category: "tooling", proficiency: 4 },
  { name: "Postman", category: "tooling", proficiency: 5 },

  // Business Logic & Transformation (Tu diferencial)
  { name: "Automatización Logística", category: "business_logic", proficiency: 5 },
  { name: "Transformación Digital", category: "business_logic", proficiency: 5 },
  { name: "Arquitectura SaaS", category: "business_logic", proficiency: 4 },
];

const CATEGORY_LABELS: Record<string, string> = {
  core: "Stack Principal",
  tooling: "Herramientas y DevOps",
  backend: "Stack Backend",
  database: "Persistencia y Datos",
  business_logic: "Negocio y Estrategia",
  design: "Diseño",
};

const CATEGORY_COLOR: Record<string, string> = {
  core: "text-[#00ff88] border-[#00ff88]/25 bg-[#00ff88]/6",
  tooling: "text-violet-400 border-violet-400/25 bg-violet-400/6",
  backend: "text-cyan-400 border-cyan-400/25 bg-cyan-400/6",
  database: "text-blue-400 border-blue-400/25 bg-blue-400/6",
  business_logic: "text-orange-400 border-orange-400/25 bg-orange-400/6",
  design: "text-pink-400 border-pink-400/25 bg-pink-400/6",
};

function ProficiencyDots({ level }: { level: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={`h-1 w-3 rounded-full transition-all duration-500 ${i <= level 
            ? "bg-[#00ff88] shadow-[0_0_8px_rgba(0,255,136,0.6)]" 
            : "bg-white/10"
          }`}
        />
      ))}
    </div>
  );
}

export function StackSection() {
  const byCategory = TECHNOLOGIES.reduce<Record<string, Technology[]>>(
    (acc, t) => ({ ...acc, [t.category]: [...(acc[t.category] ?? []), t] }),
    {}
  );

  return (
    <section id="stack" className="relative z-10 px-6 py-32">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 font-mono text-xs tracking-widest text-[#00ff88]/60">03. STACK</p>
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-6xl text-shimmer inline-block">
            Tecnologías
          </h2>
          <p className="mt-4 text-white/40 max-w-lg mx-auto">
            Herramientas y lenguajes que domino para dar vida a soluciones complejas.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {Object.entries(byCategory).map(([cat, techs], groupIndex) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
              className="rounded-2xl border border-white/8 bg-[rgba(255,255,255,0.02)] p-6"
            >
              <h3
                className={`mb-4 text-xs font-semibold uppercase tracking-widest ${(CATEGORY_COLOR[cat] || "text-white").split(" ")[0]}`}
              >
                {CATEGORY_LABELS[cat] || cat}
              </h3>
              <div className="space-y-3">
                {techs.map((tech, i) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: groupIndex * 0.1 + i * 0.04 }}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${(CATEGORY_COLOR[cat] || "text-white").split(" ")[0].replace("text-", "bg-")}`}
                      />
                      <span className="text-sm text-white/70">{tech.name}</span>
                    </div>
                    <ProficiencyDots level={tech.proficiency} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
