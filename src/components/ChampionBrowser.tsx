"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChampionSummary } from "@/types/lol";
import { FavoriteButton } from "./FavoriteButton";

interface ChampionBrowserProps {
  champions: ChampionSummary[];
  version: string;
}

const ROLES: { id: string; label: string }[] = [
  { id: "All", label: "Todos" },
  { id: "Fighter", label: "Luchador" },
  { id: "Mage", label: "Mago" },
  { id: "Assassin", label: "Asesino" },
  { id: "Tank", label: "Tanque" },
  { id: "Marksman", label: "Tirador" },
  { id: "Support", label: "Apoyo" },
];

const ROLE_LABELS: Record<string, string> = {
  Fighter: "Luchador",
  Mage: "Mago",
  Assassin: "Asesino",
  Tank: "Tanque",
  Marksman: "Tirador",
  Support: "Apoyo",
};

export function ChampionBrowser({ champions, version }: ChampionBrowserProps) {
  const [search, setSearch] = useState("");
  const [selectedRole, setSelectedRole] = useState("All");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loadedFavorites, setLoadedFavorites] = useState(false);

  useEffect(() => {
    fetch("/api/favorites")
      .then((res) => res.json())
      .then((data) => {
        setFavorites(data.favorites ?? []);
        setLoadedFavorites(true);
      })
      .catch(() => setLoadedFavorites(true));
  }, []);

  const filteredChampions = champions.filter((champ) => {
    const matchesName = champ.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesRole =
      selectedRole === "All" || champ.tags.includes(selectedRole);
    const matchesFav = !onlyFavorites || favorites.includes(champ.id);
    return matchesName && matchesRole && matchesFav;
  });

  return (
    <section className="space-y-6">
      {/* Barra de filtros */}
      <div className="flex flex-col lg:flex-row gap-4 justify-between bg-[#091428]/90 p-4 rounded-2xl border border-slate-800/90 shadow-xl backdrop-blur">
        <div className="relative flex-1 max-w-md">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
            🔍
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar campeón por nombre..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#050811] border border-slate-700/80 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-400 transition"
          />
        </div>

        <div className="flex flex-wrap gap-2 items-center">
          {ROLES.map((role) => (
            <button
              key={role.id}
              type="button"
              onClick={() => setSelectedRole(role.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                selectedRole === role.id
                  ? "bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                  : "bg-slate-900/90 text-slate-300 border border-slate-800 hover:border-slate-600 hover:text-white"
              }`}
            >
              {role.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setOnlyFavorites((prev) => !prev)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition cursor-pointer flex items-center gap-1.5 ${
              onlyFavorites
                ? "border-amber-400 bg-amber-500/20 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.25)]"
                : "border-slate-700 bg-slate-900/60 text-slate-300 hover:border-amber-500/50"
            }`}
          >
            <span>★</span> Favoritos ({favorites.length})
          </button>
        </div>
      </div>

      {/* Contador de resultados */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <span>
          Mostrando{" "}
          <strong className="text-slate-200">{filteredChampions.length}</strong>{" "}
          de {champions.length} campeones
        </span>
        {(search || selectedRole !== "All" || onlyFavorites) && (
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelectedRole("All");
              setOnlyFavorites(false);
            }}
            className="text-amber-400 hover:text-amber-300 underline cursor-pointer"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Grid de cartas */}
      {filteredChampions.length === 0 ? (
        <div className="text-center py-16 bg-[#091428]/50 border border-slate-800 rounded-2xl space-y-2">
          <p className="text-lg font-bold text-slate-200">
            No se encontraron campeones
          </p>
          <p className="text-sm text-slate-400">
            Prueba con otro nombre o desactiva el filtro de favoritos.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredChampions.map((champ, index) => (
            <Link
              key={champ.id}
              href={`/champions/${champ.id}`}
              className="group relative bg-[#091428] border border-slate-800/90 hover:border-amber-400/70 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_30px_rgba(245,158,11,0.15)]"
            >
              {/* Cabecera visual con Splash Art */}
              <div>
                <div
                  style={{ position: "relative" }}
                  className="relative h-32 w-full overflow-hidden bg-slate-950"
                >
                  <Image
                    src={`https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${champ.id}_0.jpg`}
                    alt={champ.name}
                    fill
                    priority={index < 4}
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover object-top opacity-75 group-hover:scale-110 group-hover:opacity-95 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#091428] via-[#091428]/40 to-transparent" />

                  {/* Dificultad */}
                  <span className="absolute top-2.5 right-2.5 text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-950/80 text-slate-300 border border-slate-700/80 backdrop-blur">
                    Dif. {champ.info.difficulty}/10
                  </span>
                </div>

                {/* Avatar + Nombre */}
                <div className="px-4 -mt-8 relative z-10 flex items-end gap-3 mb-3">
                  <div className="p-[2px] rounded-xl bg-gradient-to-b from-amber-300 to-amber-600 shadow-lg shrink-0">
                    <Image
                      src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/champion/${champ.image.full}`}
                      alt={champ.name}
                      width={54}
                      height={54}
                      className="rounded-[10px]"
                    />
                  </div>
                  <div className="min-w-0 pb-0.5">
                    <h2 className="font-extrabold text-lg text-white truncate group-hover:text-amber-300 transition">
                      {champ.name}
                    </h2>
                    <p className="text-xs text-amber-400/90 truncate capitalize">
                      {champ.title}
                    </p>
                  </div>
                </div>

                {/* Descripción */}
                <div className="px-4">
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
                    {champ.blurb}
                  </p>
                </div>
              </div>

              {/* Footer de la carta */}
              <div className="px-4 py-3 bg-[#060d1b]/90 border-t border-slate-800/80 flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1">
                  {champ.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded bg-cyan-950/70 text-cyan-300 border border-cyan-500/20"
                    >
                      {ROLE_LABELS[tag] ?? tag}
                    </span>
                  ))}
                </div>

                {loadedFavorites && (
                  <FavoriteButton
                    championId={champ.id}
                    initialIsFavorite={favorites.includes(champ.id)}
                    onToggle={setFavorites}
                  />
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}