import { useNavigate } from 'react-router-dom'
import { useFavoris } from '../context/FavorisContext'
import SerieCard from '../components/SerieCard'

export default function Favoris() {
  const { favoris } = useFavoris()
  const navigate = useNavigate()

  return (
    <main className="page favoris">
      <div className="favoris__header">
        <h1 className="favoris__title">
          Mes favoris
          {favoris.length > 0 && (
            <span className="favoris__count">{favoris.length}</span>
          )}
        </h1>
        <p className="favoris__subtitle">
          {favoris.length > 0
            ? `${favoris.length} série${favoris.length > 1 ? 's' : ''} dans votre liste`
            : 'Votre liste personnelle'}
        </p>
      </div>

      {favoris.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state__icon">🎭</span>
          <h2>Votre liste est vide</h2>
          <p>
            Parcourez le catalogue et ajoutez vos séries préférées en cliquant sur le{' '}
            <strong>♡</strong> sur chaque carte.
          </p>
          <button className="btn btn--primary" onClick={() => navigate('/')}>
            Découvrir les séries
          </button>
        </div>
      ) : (
        <div className="series-grid">
          {favoris.map((serie) => (
            <SerieCard key={serie.id} serie={serie} />
          ))}
        </div>
      )}
    </main>
  )
}
