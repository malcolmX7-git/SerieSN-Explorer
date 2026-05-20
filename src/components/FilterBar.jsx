const GENRES = ['Tous', 'Drame', 'Comédie', 'Romance', 'Thriller', 'Action', 'Policier', 'Historique', 'Aventure', 'Famille', 'Musique', 'Mystère', 'Social', 'Religion', 'Environnement', 'Jeunesse']
const CHAINES = ['Toutes', 'RTS1', '2STV', 'TFM', 'RDV', 'Canal+']

export default function FilterBar({ genreActif, chaineActive, onGenreChange, onChaineChange }) {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label className="filter-label">Genre</label>
        <div className="filter-chips">
          {GENRES.map((genre) => (
            <button
              key={genre}
              className={`chip ${genreActif === genre ? 'chip--active' : ''}`}
              onClick={() => onGenreChange(genre)}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label className="filter-label">Chaîne</label>
        <div className="filter-chips">
          {CHAINES.map((chaine) => (
            <button
              key={chaine}
              className={`chip ${chaineActive === chaine ? 'chip--active' : ''}`}
              onClick={() => onChaineChange(chaine)}
            >
              {chaine}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
