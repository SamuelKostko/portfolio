import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "SAMUEL KOSTKO",
  description:
    "Portfolio profesional. Especializado en experiencias web de alto impacto.",
  keywords: ["frontend", "developer", "react", "nextjs", "typescript"],
  authors: [{ name: "Samuel Kostko" }],
  openGraph: {
    title: "Samuel Kostko — Software Developer",
    description: "Portfolio profesional. Experiencias web de alto impacto.",
    type: "website",
    locale: "es_ES",
  },
};

export const viewport: Viewport = {
  themeColor: "#00ff88",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${GeistSans.variable} ${GeistMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased bg-background text-foreground selection:bg-[#00ff88]/30 selection:text-white">
        {/* Global effects */}
        <div className="noise-bg" aria-hidden="true" />
        
        {/* Decorative background blobs */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#00ff88]/10 blur-[120px] animate-slow-spin" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-violet-600/10 blur-[120px] animate-slow-spin" style={{ animationDirection: 'reverse' }} />
        </div>

        {children}
      </body>
    </html>
  );
}
