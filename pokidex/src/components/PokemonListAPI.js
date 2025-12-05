import React, { useEffect, useState } from 'react';

function PokemonListAPI() {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    const loadPokemons = async () => {
      try {
        //récup liste
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=200');
        const data = await response.json();

        //récupdétails + trad FR
	    const detailedPokemons = await Promise.all(
          data.results.map(async (pokemon) => {
            //Infos techniques
            const res = await fetch(pokemon.url);
            const p = await res.json();

            //Infos escpes
            const speciesRes = await fetch(p.species.url);
            const species = await speciesRes.json();

            // Nom FR
            const frName =
              species.names.find((n) => n.language.name === "fr")?.name || p.name;

           // Desc FR
            const frDescription =
              species.flavor_text_entries.find((entry) => entry.language.name === "fr")
                ?.flavor_text.replace(/\n|\f/g, " ") || "Aucune description en français.";


	   // Types FRm
	  const frTypes = await Promise.all(
              p.types.map(async (t) => {
                const typeRes = await fetch(t.type.url);
                const typeData = await typeRes.json();
                
                return typeData.names.find((n) => n.language.name === "fr")?.name || t.type.name;
              })
            );

            return {
              id: p.id,
              name: frName,
              img: p.sprites.front_default,
              types: frTypes,
              height: p.height,
              weight: p.weight,
              description: frDescription,
            };
          })
        );

        setPokemons(detailedPokemons);
      } catch (error) {
        console.error("Erreur API :", error);
      }
    };

    loadPokemons();
  }, []);

  return (
    <div>
      <h2>Pokémon avec détails (FR)</h2>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px"}}>
        {pokemons.map((p) => (
          <div
            key={p.id}
            style={{ border: "1px solid #141414", padding: "10px", width: "180px"}}
          >
            <img
              src={p.img}
              alt={p.name}
              style={{ width: "120px", height: "120px" }}
            />

            <h3>{p.name}</h3>

            <p><strong>Types :</strong></p>
            <ul>
              {p.types.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>

            <p><strong>Taille :</strong> {p.height}</p>
            <p><strong>Poids :</strong> {p.weight}</p>

            <p style={{ fontSize: "18px" }}><strong>Description :</strong> {p.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PokemonListAPI;

