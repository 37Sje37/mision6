export interface ChampionSummary {
  id: string;
  key: string;
  name: string;
  title: string;
  blurb: string;
  tags: string[];
  info: {
    attack: number;
    defense: number;
    magic: number;
    difficulty: number;
  };
  image: {
    full: string;
  };
}

export interface ChampionSpell {
  id: string;
  name: string;
  description: string;
  image: {
    full: string;
  };
}

export interface ChampionDetail extends ChampionSummary {
  lore: string;
  allytips: string[];
  enemytips: string[];
  passive: {
    name: string;
    description: string;
    image: {
      full: string;
    };
  };
  spells: ChampionSpell[];
}