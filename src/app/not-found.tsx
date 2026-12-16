import Link from "next/link";

export default function GlobalNotFound() {
  return (
    <div className="text-center py-16 space-y-4 bg-slate-900/50 border border-slate-800 rounded-2xl">
      <h2 className="text-2xl font-bold text-amber-400">
        404 · Página no encontrada
      </h2>
      <p className="text-slate-400 text-sm">
        La ruta que estás buscando no existe.
      </p>
      <Link
        href="/"
        className="inline-block px-4 py-2 bg-amber-500 text-slate-950 font-semibold rounded-lg"
      >
        Volver al inicio
      </Link>
    </div>
  );
}