import React from 'react';
import pokemons from '../datas/pokemonList.json'; // Import direct du fichier JSON
const PokemonList3 = () => {
return (
<div>
<ul>
{pokemons.map((pokemon, index) => (
<li key={index}>
{pokemon.name} - Type : {pokemon.type}
</li>
))}
</ul>
</div>
);
};

export default PokemonList3;
