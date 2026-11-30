import "./PokemonTypeButton.css"

export default function PokemonTypeButton({label, isToggled, onClick}){
  return (
    <button
      type="button"
      onClick={onClick}
      className={isToggled ? 'type-button type-button-active' : 'type-button'}>
      {label}
      </button>
  )
}
