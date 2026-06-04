export default function SearchBar({ value, onChange }) {
  return (
    <input
      className="search-bar"
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="Поиск по названию"
      aria-label="Поиск по названию"
    />
  )
}
