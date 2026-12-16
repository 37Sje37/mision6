import { ChampionDetail, ChampionSummary } from "@/types/lol";

const DDRAGON_BASE = "https://ddragon.leagueoflegends.com";

export async function getLatestVersion(): Promise<string> {
  const res = await fetch(`${DDRAGON_BASE}/api/versions.json`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error("No se pudo obtener la versión de Data Dragon");
  }

  const versions: string[] = await res.json();
  return versions[0];
}

export async function getAllChampions(): Promise<{
  version: string;
  champions: ChampionSummary[];
}> {
  const version = await getLatestVersion();
  const res = await fetch(
    `${DDRAGON_BASE}/cdn/${version}/data/es_ES/champion.json`,
    { next: { revalidate: 3600 } }
  );

  if (!res.ok) {
    throw new Error("Error al cargar el listado de campeones");
  }

  const json = await res.json();
  const champions: ChampionSummary[] = Object.values(json.data);

  return { version, champions };
}

export async function getChampionBySlug(slug: string): Promise<{
  version: string;
  champion: ChampionDetail | null;
}> {
  const version = await getLatestVersion();
  const formattedSlug = slug.charAt(0).toUpperCase() + slug.slice(1);

  const res = await fetch(
    `${DDRAGON_BASE}/cdn/${version}/data/es_ES/champion/${formattedSlug}.json`,
    { next: { revalidate: 3600 } }
  );

  if (res.status === 403 || res.status === 404) {
    return { version, champion: null };
  }

  if (!res.ok) {
    throw new Error(`Error al consultar el campeón ${slug}`);
  }

  const json = await res.json();
  const champion: ChampionDetail | undefined = json.data?.[formattedSlug];

  return {
    version,
    champion: champion ?? null,
  };
}