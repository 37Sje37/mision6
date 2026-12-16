import Image from "next/image";
import { notFound } from "next/navigation";
import { getChampionBySlug } from "@/lib/riot";

interface ChampionPageProps {
  params: Promise<{ slug: string }>;
}

const ROLE_LABELS: Record<string, string> = {
  Fighter: "Luchador",
  Mage: "Mago",
  Assassin: "Asesino",
  Tank: "Tanque",
  Marksman: "Tirador",
  Support: "Apoyo",
};

export default async function ChampionDetailPage({ params }: ChampionPageProps) {
  const { slug } = await params;
  const { version, champion } = await getChampionBySlug(slug);

  if (!champion) {
    notFound();
  }

  return (
    <article className="space-y-8">
      {/* Banner principal */}
      <div className="relative rounded-3xl overflow-hidden border border-amber-500/30 bg-[#091428] shadow-2xl">
        <div className="relative h-72 sm:h-96 w-full">
          <Image
            src={`https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${champion.id}_0.jpg`}
            alt={champion.name}
            fill
            priority
            className="object-cover object-top opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#091428] via-[#091428]/55 to-transparent" />
        </div>

        <div className="relative px-6 sm:px-10 -mt-28 flex flex-col sm:flex-row gap-6 items-start sm:items-end">
          <div className="p-1 rounded-2xl bg-gradient-to-b from-amber-300 via-amber-500 to-amber-700 shadow-[0_0_25px_rgba(245,158,11,0.4)] shrink-0">
            <Image
              src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/champion/${champion.image.full}`}
              alt={champion.name}
              width={108}
              height={108}
              className="rounded-xl"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex flex-wrap gap-2">
              {champion.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/40"
                >
                  {ROLE_LABELS[tag] ?? tag}
                </span>
              ))}
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
              {champion.name}
            </h1>
            <p className="text-lg text-amber-400 capitalize font-semibold">
              {champion.title}
            </p>
          </div>
        </div>

        {/* Lore y Barras de Estadísticas */}
        <div className="px-6 sm:px-10 py-8 space-y-8">
          <p className="text-slate-300 leading-relaxed text-sm sm:text-base max-w-4xl border-l-2 border-amber-500/60 pl-4">
            {champion.lore}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-slate-800/90">
            <StatBar
              label="Ataque Físico"
              value={champion.info.attack}
              color="from-red-500 to-orange-400"
            />
            <StatBar
              label="Defensa"
              value={champion.info.defense}
              color="from-emerald-500 to-teal-400"
            />
            <StatBar
              label="Poder Mágico"
              value={champion.info.magic}
              color="from-cyan-500 to-blue-400"
            />
            <StatBar
              label="Dificultad"
              value={champion.info.difficulty}
              color="from-amber-500 to-yellow-300"
            />
          </div>
        </div>
      </div>

      {/* Habilidades */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-black text-white">Kit de Habilidades</h2>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-amber-500/40 to-transparent" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Pasiva */}
          <div className="bg-[#091428] border border-amber-500/30 rounded-2xl p-5 flex gap-4 hover:border-amber-400/60 transition">
            <div className="relative shrink-0">
              <Image
                src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/passive/${champion.passive.image.full}`}
                alt={champion.passive.name}
                width={56}
                height={56}
                className="rounded-xl h-14 w-14 border-2 border-amber-400/70"
              />
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-black px-2 py-0.5 rounded bg-amber-500 text-slate-950">
                P
              </span>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest text-amber-400 font-bold">
                Habilidad Pasiva
              </span>
              <h3 className="font-bold text-base text-white">
                {champion.passive.name}
              </h3>
              <p
                className="text-xs text-slate-300 leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: champion.passive.description,
                }}
              />
            </div>
          </div>

          {/* Q, W, E, R */}
          {champion.spells.map((spell, idx) => {
            const keys = ["Q", "W", "E", "R"];
            return (
              <div
                key={spell.id}
                className="bg-[#091428] border border-slate-800 rounded-2xl p-5 flex gap-4 hover:border-cyan-500/50 transition"
              >
                <div className="relative shrink-0">
                  <Image
                    src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/spell/${spell.image.full}`}
                    alt={spell.name}
                    width={56}
                    height={56}
                    className="rounded-xl h-14 w-14 border border-slate-700"
                  />
                  <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-black px-2 py-0.5 rounded bg-cyan-500 text-slate-950">
                    {keys[idx]}
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-widest text-cyan-400 font-bold">
                    Tecla {keys[idx]}
                  </span>
                  <h3 className="font-bold text-base text-white">{spell.name}</h3>
                  <p
                    className="text-xs text-slate-300 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: spell.description }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Consejos tácticos si existen */}
      {(champion.allytips.length > 0 || champion.enemytips.length > 0) && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {champion.allytips.length > 0 && (
            <div className="bg-[#091428]/80 border border-emerald-500/25 rounded-2xl p-5 space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400">
                ✓ Jugando con {champion.name}
              </h3>
              <ul className="space-y-2 text-xs text-slate-300 list-disc pl-4">
                {champion.allytips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          )}

          {champion.enemytips.length > 0 && (
            <div className="bg-[#091428]/80 border border-rose-500/25 rounded-2xl p-5 space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-rose-400">
                ✕ Jugando contra {champion.name}
              </h3>
              <ul className="space-y-2 text-xs text-slate-300 list-disc pl-4">
                {champion.enemytips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}
    </article>
  );
}

function StatBar({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  const percentage = Math.min(100, Math.max(0, value * 10));

  return (
    <div className="bg-[#050811]/90 border border-slate-800 rounded-xl p-4 space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-400 font-medium">{label}</span>
        <span className="font-mono font-bold text-slate-100">{value} / 10</span>
      </div>
      <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}