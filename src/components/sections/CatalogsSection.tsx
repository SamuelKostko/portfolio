"use client";

import Image from "next/image";

interface Catalog {
  id: string;
  title: string;
  description: string;
  image: string;
  link?: string;
}

const CATALOGS: Catalog[] = [
  {
    id: "aromas-corazon",
    title: "Aromas del Corazón",
    description: "Catálogo de productos aromáticos y esencias. Presentación visual de la línea completa para ventas y distribuidores.",
    image: "/catalogs/aromas-corazon.png",
    link: "https://www.aromasdelcorazon.com/",
  },
  {
    id: "hyoss-art",
    title: "Hyoss Art",
    description: "Catálogo de arte y decoración. Obras, colecciones y piezas exclusivas para clientes y galerías.",
    image: "/catalogs/hyoss-art.png",
    link: "https://hyoss.vercel.app/",
  },
  {
    id: "atelier-mar",
    title: "Atelier Mar",
    description: "Catálogo de moda y accesorios. Colecciones de temporada y productos destacados para venta directa.",
    image: "/catalogs/atelier-mar.png",
    link: "https://atelier-puce.vercel.app/",
  },
];

export function CatalogsSection() {
  return (
    <section id="catalogs" className="relative z-10 px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p className="mb-3 font-mono text-xs tracking-widest text-[#00ff88]/60">CATÁLOGOS</p>
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-6xl text-shimmer inline-block">
            Catálogos Destacados
          </h2>
          <p className="mt-4 text-white/45">
            Selección de catálogos comerciales y de productos.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CATALOGS.map((cat) => (
            <div
              key={cat.id}
              className="flex flex-col rounded-2xl border border-white/8 bg-[rgba(255,255,255,0.03)] p-6 backdrop-blur-sm overflow-hidden"
            >
              <div className="relative w-full h-48 mb-4 rounded-xl overflow-hidden border border-white/10 bg-white/5">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <h3 className="font-semibold text-white/90 text-lg mb-2">{cat.title}</h3>
              <p className="text-white/45 text-sm mb-4 flex-1">{cat.description}</p>
              {cat.link && (
                <a
                  href={cat.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-auto text-[#00ff88]/80 hover:text-[#00ff88] text-sm font-medium"
                >
                  Ver catálogo →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
