import Link from "next/link";

export default function ChampionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <Link
          href="/"
          className="text-sm text-amber-400 hover:text-amber-300 font-medium"
        >
          ← Volver al listado de campeones
        </Link>
        <span className="text-xs text-slate-500 uppercase tracking-wider">
          Ficha Técnica del Campeón
        </span>
      </div>
      {children}
    </div>
  );
}