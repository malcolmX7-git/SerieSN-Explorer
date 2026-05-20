export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
      <input
        type="text"
        className="search-input"
        placeholder="Rechercher une série..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Rechercher une série"
      />
      {value && (
        <button className="search-clear" onClick={() => onChange('')} aria-label="Effacer la recherche">
          ✕
        </button>
      )}
    </div>
  )
}
