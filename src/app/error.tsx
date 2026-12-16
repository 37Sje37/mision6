"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="text-center py-16 space-y-4 bg-red-950/20 border border-red-900/50 rounded-2xl p-6">
      <h2 className="text-2xl font-bold text-red-400">
        Error al conectar con los servidores
      </h2>
      <p className="text-slate-300 text-sm">{error.message}</p>
      <button
        type="button"
        onClick={() => reset()}
        className="px-4 py-2 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-400 cursor-pointer"
      >
        Reintentar
      </button>
    </div>
  );
}