// pokemon.model.ts

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonBasic[];
}

export interface PokemonBasic {
  name: string;
  url: string; // URL สำหรับดึงรายละเอียดของ Pokémon แต่ละตัว
}

// สำหรับดึงรายละเอียด Pokémon เพิ่มเติม (Optional)
export interface PokemonDetail {
  id: number;
  name: string;
  sprites: {
    front_default: string;
    other?: any;
  };
  types: PokemonType[];
  stats: PokemonStat[];
}

export interface PokemonType {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: {
    name: string;
    url: string;
  };
}
