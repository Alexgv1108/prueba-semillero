import { Pokemon } from "./Pokemon.interface";

export interface ResponsePokemon {
    count : number,
    results: Pokemon[]
}