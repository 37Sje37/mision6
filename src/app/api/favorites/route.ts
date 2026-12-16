import { NextRequest, NextResponse } from "next/server";

const favoriteChampions = new Set<string>(["Ahri", "Yasuo"]);

export async function GET() {
  return NextResponse.json(
    { favorites: Array.from(favoriteChampions) },
    { status: 200 }
  );
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const championId =
      typeof body?.championId === "string" ? body.championId.trim() : "";

    if (!championId) {
      return NextResponse.json(
        { error: "El campo 'championId' es obligatorio" },
        { status: 400 }
      );
    }

    if (favoriteChampions.has(championId)) {
      return NextResponse.json(
        {
          message: "El campeón ya estaba en favoritos",
          favorites: Array.from(favoriteChampions),
        },
        { status: 200 }
      );
    }

    favoriteChampions.add(championId);

    return NextResponse.json(
      {
        message: `${championId} añadido a favoritos`,
        favorites: Array.from(favoriteChampions),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Cuerpo JSON inválido" },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const championId = searchParams.get("championId")?.trim();

  if (!championId) {
    return NextResponse.json(
      { error: "Debes indicar ?championId= en la URL" },
      { status: 400 }
    );
  }

  if (!favoriteChampions.has(championId)) {
    return NextResponse.json(
      { error: `El campeón '${championId}' no existe en favoritos` },
      { status: 404 }
    );
  }

  favoriteChampions.delete(championId);

  return NextResponse.json(
    {
      message: `${championId} eliminado de favoritos`,
      favorites: Array.from(favoriteChampions),
    },
    { status: 200 }
  );
}