import PokemonTypeButton from '../PokemonTypeButton/PokemonTypeButton.jsx';

const pokemonTypes = [
  'Bug',
  'Electric',
  'Fairy',
  'Fighting',
  'Fire',
  'Flying',
  'Grass',
  'Ground',
  'Normal',
  'Poison',
  'Psychic',
  'Rock',
  'Water',
];

export default function PokemonTypeButtonGroup({ toggledTypes, onTypeToggle }) {
  return (
    <div>
      {pokemonTypes.map((type) => (
        <PokemonTypeButton
          key={type}
          label={type}
          onClick={() => onTypeToggle(type)}
          isToggled={toggledTypes.includes(type)}
        />
      ))}
    </div>
  );
}
