import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { PokemonService } from '../../services/pokemon';
import { ResponsePokemon } from '../../models/ResponsePokemon.interface';
import { Pokemon } from '../../models/Pokemon.interface';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  pokemons: Pokemon[] | null = null;
  pokemon: Pokemon | null = null;
  searchTerm: string = '';

  constructor(private pokemonService: PokemonService) { }

  ngOnInit() {
    this.pokemonService.getPokemons(10, 10).subscribe({
      next: (data : ResponsePokemon) => {
        console.log('Pokémon cargados:', data);
        this.pokemons = data.results;
      },
      error: (err) => {
        console.error('Error cargando pokémon:', err);
      }
    });
  }

  findPokemonByName(name: string) {
    this.pokemonService.getPokemonByName(name).subscribe({
      next: (data: Pokemon) => {
        this.pokemon = data;
        console.log('Pokémon encontrado:', data);
      },
      error: (err) => {
        console.error('Error encontrando pokémon:', err);
      }
    });
  }
}
