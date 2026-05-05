# Portfolio — Developer-First

Stack: **Next.js 14 · TypeScript · Tailwind CSS · Framer Motion**

## Inicio rápido

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

---

## Estructura

```
src/
├── app/
│   ├── globals.css        # Variables CSS, keyframes, utilidades
│   ├── layout.tsx         # Fuentes Geist, metadata, viewport
│   └── page.tsx           # Ensamblaje de secciones
├── components/
│   ├── effects/
│   │   ├── CustomCursor.tsx   # Cursor dual (ring + dot) con spring physics
│   │   └── DynamicGrid.tsx    # Canvas grid reactivo al mouse
│   ├── sections/
│   │   ├── HeroSection.tsx    # FlipWords + GlowButton + scroll indicator
│   │   ├── ProjectsSection.tsx # Bento Grid con BorderBeam on hover
│   │   ├── ExperienceSection.tsx # Timeline alternado
│   │   ├── StackSection.tsx   # Grid por categoría con proficiency dots
│   │   └── ContactSection.tsx # Links + CTA
│   └── ui/
│       ├── Navbar.tsx         # Nav flotante con animated pill
│       └── BorderBeam.tsx     # Efecto conic-gradient giratorio
├── hooks/
│   └── useScrollReveal.ts     # IntersectionObserver → fade+slide
├── lib/
│   └── utils.ts               # cn() helper
└── types/
    └── index.ts               # Tipos compartidos
```

---

## Personalización rápida

### Cambiar acento de Esmeralda a Violeta
En `globals.css`, línea `--neon`:
```css
/* Esmeralda (default) */
--neon: 152 100% 50%;
--neon-rgb: 0, 255, 136;

/* Violeta */
--neon: 271 91% 65%;
--neon-rgb: 168, 85, 247;
```

### Añadir tu contenido
- **Proyectos** → `ProjectsSection.tsx`, array `PROJECTS`
- **Experiencia** → `ExperienceSection.tsx`, array `JOBS`
- **Stack** → `StackSection.tsx`, array `TECHNOLOGIES`
- **Nombre y roles** → `HeroSection.tsx`, array `ROLES` y texto del `<h1>`

---

## Dependencias clave

| Paquete | Uso |
|---|---|
| `framer-motion` | Animaciones, spring physics, AnimatePresence |
| `geist` | Fuentes Geist Sans + Mono (Vercel) |
| `tailwindcss-animate` | Keyframes adicionales vía Tailwind |
| `clsx` + `tailwind-merge` | Merge seguro de clases |

## Deploy

```bash
npm run build   # Verifica tipos + build
npx vercel      # Deploy a Vercel
```
