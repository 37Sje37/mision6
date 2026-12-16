import { getAllChampions } from "@/lib/riot";
import { ChampionBrowser } from "@/components/ChampionBrowser";

export default async function HomePage() {
  const { version, champions } = await getAllChampions();

  return (
    <div className="space-y-8">
      <div className="relative rounded-2xl overflow-hidden border border-amber-500/25 bg-gradient-to-r from-[#0a162b] via-[#0d1f3c] to-[#091428] p-6 sm:p-10 shadow-2xl">
        <div className="absolute -right-20 -top-20 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-400">
              Elige a tu Campeón
            </p>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              Campeones de{" "}
              <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent">
                Runaterra
              </span>
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Explora los {champions.length} campeones disponibles, filtra por
              rol de combate, consulta sus habilidades y guarda tus favoritos.
            </p>
          </div>

          <div className="flex sm:flex-col items-start sm:items-end gap-2 shrink-0">
            <div className="px-4 py-2 rounded-xl bg-slate-950/70 border border-amber-500/30 backdrop-blur">
              <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                Versión Oficial
              </span>
              <span className="text-lg font-mono font-bold text-amber-400">
                Parche {version}
              </span>
            </div>
          </div>
        </div>
      </div>

      <ChampionBrowser champions={champions} version={version} />
    </div>
  );
}