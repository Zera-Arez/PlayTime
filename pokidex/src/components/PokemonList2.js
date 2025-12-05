import React from 'react';
import pokemons from '../datas/pokemonList.json'; // Import du fichier JSON
const PokemonList2 = () => {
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
export default PokemonList2;
