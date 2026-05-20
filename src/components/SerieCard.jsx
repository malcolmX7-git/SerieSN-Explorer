import { useNavigate } from 'react-router-dom'
import StarRating from './StarRating'
import { useFavoris } from '../context/FavorisContext'

export default function SerieCard({ serie }) {
  const navigate = useNavigate()
  const { estFavori, ajouterFavori, retirerFavori } = useFavoris()
  const favori = estFavori(serie.id)

  const handleFavori = (e) => {
    e.stopPropagation()
    favori ? retirerFavori(serie.id) : ajouterFavori(serie)
  }

  return (
    <article className="serie-card" onClick={() => navigate(`/serie/${serie.id}`)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && navigate(`/serie/${serie.id}`)}>
      <div className="serie-card__image-wrapper">
        <img
          src={serie.image}
          alt={`Affiche de ${serie.titre}`}
          className="serie-card__image"
          loading="lazy"
        />
        {serie.enCours && <span className="badge badge--encours">En cours</span>}
        <button
          className={`btn-favori ${favori ? 'btn-favori--active' : ''}`}
          onClick={handleFavori}
          aria-label={favori ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        >
          {favori ? '♥' : '♡'}
        </button>
      </div>

      <div className="serie-card__body">
        <h3 className="serie-card__titre">{serie.titre}</h3>
        <p className="serie-card__chaine">{serie.chaine} · {serie.annee}</p>
        <div className="serie-card__genres">
          {serie.genre.map((g) => (
            <span key={g} className="tag">{g}</span>
          ))}
        </div>
        <StarRating note={serie.note} />
      </div>
    </article>
  )
}
