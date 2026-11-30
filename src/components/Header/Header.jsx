import "./Header.css"
import PokemonTypeButtonGroup from "../PokemonTypeButtonGroup/PokemonTypeButtonGroup.jsx"

export default function Header({ searchTerm, updateSearchTerm, toggledTypes, onTypeToggle}){
  return (
    <div className="header">
      <h1>Pokemon!</h1>
      <input
        type="text"
        className="search-bar"
        value={searchTerm}
        onChange={(event) => updateSearchTerm(event.target.value)}
        placeholder="Search by name..."/>
      <PokemonTypeButtonGroup
        toggledTypes={toggledTypes}
        onTypeToggle={onTypeToggle}
      />
      </div>
  )
}
