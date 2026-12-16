import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "NEXUS DB · Explorador de Runaterra",
  description:
    "Explorador oficial de campeones de League of Legends con Next.js 16 App Router",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className="bg-[#060913] text-slate-100 min-h-screen flex flex-col selection:bg-amber-500/30 selection:text-amber-200 relative overflow-x-hidden">
        {/* Resplandor ambiental Hextech */}
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-[#091428] to-[#060913]" />

        <header className="border-b border-amber-500/20 bg-[#091428]/80 sticky top-0 z-30 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 p-[1.5px] shadow-[0_0_15px_rgba(245,158,11,0.35)] group-hover:shadow-[0_0_25px_rgba(245,158,11,0.6)] transition">
                <div className="w-full h-full bg-[#091428] rounded-[7px] flex items-center justify-center font-black text-amber-400 text-lg">
                  N
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-black text-lg tracking-widest bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent">
                  NEXUS<span className="text-slate-100">DB</span>
                </span>
                <span className="text-[10px] tracking-[0.2em] text-cyan-400/80 uppercase -mt-1">
                  Runeterra Archives
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full bg-cyan-950/60 text-cyan-300 border border-cyan-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                Data Dragon Live
              </span>
            </div>
          </nav>
        </header>

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
          {children}
        </main>

        <footer className="border-t border-slate-800/80 bg-[#050811] py-6 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <span>NEXUS DB · Misión M6 Next.js 16 App Router</span>
            <span>Datos e imágenes cortesía de Riot Games Data Dragon</span>
          </div>
        </footer>
      </body>
    </html>
  );
}