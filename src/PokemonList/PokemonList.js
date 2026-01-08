import React from 'react'
import './PokemonList.css'

function PokemonList({ pokemon }) {
    return (
        <div>
            {pokemon.map((name, index) => (
                <div key={index}>{name}</div>
            ))}
        </div>
    )
}

export default PokemonList