import { CustomCursor } from "@/components/effects/CustomCursor";
import { DynamicGrid } from "@/components/effects/DynamicGrid";
import { Navbar } from "@/components/ui/Navbar";
import { ProjectScreenshot } from "@/components/ui/ProjectScreenshot";

export default function TamCargoCaseStudyPage() {
  return (
    <>
      <CustomCursor />
      <DynamicGrid />
      <Navbar />

      <main className="relative z-10 px-6 pb-24 pt-28">
        <div className="mx-auto max-w-5xl">
          <header className="mb-10">
            <p className="mb-3 font-mono text-xs tracking-widest text-[#00ff88]/60">
              CASE STUDY — 2026
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl text-shimmer inline-block">
              TAM Cargo
            </h1>
            <p className="mt-4 text-white/45 leading-relaxed">
              Web corporativa enfocada en presentar soluciones logísticas integrales
              (compras, consolidación, carga marítima y aérea, y gestión aduanera)
              con CTAs claros para cotizar y contactar.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://tam-cargo.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/80 hover:text-white hover:border-white/15 transition-colors"
                data-cursor-grow
              >
                Visitar sitio en vivo →
              </a>
              <a
                href="/#projects"
                className="inline-flex items-center rounded-full border border-white/10 bg-transparent px-4 py-2 text-sm font-medium text-white/50 hover:text-white/80 hover:border-white/15 transition-colors"
                data-cursor-grow
              >
                Volver a Proyectos
              </a>
            </div>
          </header>

          <section className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/8 bg-[rgba(255,255,255,0.03)] p-6 backdrop-blur-sm md:col-span-2">
              <h2 className="text-lg font-semibold text-white/90">Alcance</h2>
              <p className="mt-3 text-sm text-white/45 leading-relaxed">
                Estructuración del contenido por servicios para comunicar la propuesta
                de valor y reducir fricción en el proceso de cotización.
              </p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-[rgba(255,255,255,0.03)] p-6 backdrop-blur-sm">
              <h2 className="text-lg font-semibold text-white/90">Pilares</h2>
              <ul className="mt-3 space-y-2 text-sm text-white/45">
                <li>• Servicios 360° (marítimo / aéreo / aduanas)</li>
                <li>• Enfoque en confianza y visibilidad del envío</li>
                <li>• CTAs directos: asesor / cotizar / WhatsApp</li>
              </ul>
            </div>
          </section>

          <section className="mt-10">
            <div className="mb-5">
              <h2 className="text-2xl font-semibold text-white/90">Screenshots</h2>
              <p className="mt-2 text-sm text-white/45">
                3 capturas representativas de la home (hero, servicios y cierre).
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <ProjectScreenshot
                src="/projects/tam-cargo/01.png"
                alt="TAM Cargo — Screenshot 1"
                hint="public/projects/tam-cargo/01.png"
                priority
              />
              <ProjectScreenshot
                src="/projects/tam-cargo/02.png"
                alt="TAM Cargo — Screenshot 2"
                hint="public/projects/tam-cargo/02.png"
              />
              <div className="md:col-span-2">
                <ProjectScreenshot
                  src="/projects/tam-cargo/03.png"
                  alt="TAM Cargo — Screenshot 3"
                  hint="public/projects/tam-cargo/03.png"
                />
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
