// src/app/components/pokemon-list/pokemon-list.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { ToastModule } from 'primeng/toast';
import { ProgressBarModule } from 'primeng/progressbar';
import { TagModule } from 'primeng/tag';
import { PokemonService } from '../../services/pokemon.service';
import { forkJoin, Observable } from 'rxjs';
import { PokemonDetail } from '../../models/pokemon.model';

// Type definitions for internal component use
interface PokemonStat {
  name: string;
  value: number;
}

interface Pokemon {
  id: number;
  name: string;
  sprite: string;
  types: string[];
  stats: PokemonStat[];
}

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, DialogModule, ToastModule, ProgressBarModule, TagModule],
  templateUrl: './pokemon-list.html',
  styleUrls: ['./pokemon-list.css']
})
export class PokemonListComponent {
  pokemons: Pokemon[] = [];
  loading = true;
  displayDialog = false;
  selectedPokemon: Pokemon | null = null;

  constructor(private ps: PokemonService) {}

  ngOnInit() {
    this.loadPokemons();
  }

  loadPokemons() {
    this.loading = true;

    this.ps.getPokemons().subscribe((data) => {
      const requests: Observable<PokemonDetail>[] = data.results.map((p) =>
        this.ps.getPokemonDetail(p.url)
      );

      forkJoin(requests).subscribe((details: PokemonDetail[]) => {
        this.pokemons = details.map((d) => ({
          id: d.id,
          name: d.name,
          sprite: d.sprites.front_default,
          types: d.types.map((t) => t.type.name),
          stats: d.stats.map((s) => ({
            name: s.stat.name,
            value: s.base_stat
          }))
        }));
        this.loading = false;
      });
    });
  }

  showDetail(pokemon: Pokemon) {
    this.selectedPokemon = pokemon;
    this.displayDialog = true;
  }

  /**
   * Get Tailwind color classes based on Pokemon type
   */
  getTypeColor(type: string): string {
    const typeColors: { [key: string]: string } = {
      normal: 'bg-gray-500',
      fire: 'bg-red-500',
      water: 'bg-blue-500',
      electric: 'bg-yellow-500',
      grass: 'bg-green-500',
      ice: 'bg-cyan-400',
      fighting: 'bg-red-700',
      poison: 'bg-purple-600',
      ground: 'bg-amber-600',
      flying: 'bg-indigo-400',
      psychic: 'bg-pink-500',
      bug: 'bg-lime-500',
      rock: 'bg-gray-600',
      ghost: 'bg-purple-700',
      dragon: 'bg-indigo-700',
      dark: 'bg-gray-800',
      steel: 'bg-slate-400',
      fairy: 'bg-pink-400'
    };
    return typeColors[type.toLowerCase()] || 'bg-gray-400';
  }

  /**
   * Calculate total base stats for a Pokemon
   */
  getTotalStats(pokemon: Pokemon): number {
    return pokemon.stats.reduce((sum: number, stat: PokemonStat) => sum + stat.value, 0);
  }
}
