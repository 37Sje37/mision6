"use client";

import { useState } from "react";

interface FavoriteButtonProps {
  championId: string;
  initialIsFavorite: boolean;
  onToggle?: (updatedFavorites: string[]) => void;
}

export function FavoriteButton({
  championId,
  initialIsFavorite,
  onToggle,
}: FavoriteButtonProps) {
  const [isFavorite, setIsFavorite] = useState(initialIsFavorite);
  const [loading, setLoading] = useState(false);

  async function handleToggle(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setLoading(true);

    try {
      if (isFavorite) {
        const res = await fetch(
          `/api/favorites?championId=${encodeURIComponent(championId)}`,
          { method: "DELETE" }
        );
        if (res.ok) {
          const data = await res.json();
          setIsFavorite(false);
          onToggle?.(data.favorites);
        }
      } else {
        const res = await fetch("/api/favorites", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ championId }),
        });
        if (res.ok) {
          const data = await res.json();
          setIsFavorite(true);
          onToggle?.(data.favorites);
        }
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={loading}
      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer shrink-0 ${
        isFavorite
          ? "bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 shadow-[0_0_12px_rgba(245,158,11,0.45)] hover:brightness-110"
          : "bg-slate-900 text-slate-300 border border-slate-700 hover:border-amber-400 hover:text-amber-300"
      } disabled:opacity-50`}
    >
      {loading ? "..." : isFavorite ? "★ Favorito" : "☆ Guardar"}
    </button>
  );
}