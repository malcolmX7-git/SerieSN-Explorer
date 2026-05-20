import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import seriesData from '../data/series.json'
import StarRating from '../components/StarRating'
import Loader from '../components/Loader'
import { useFavoris } from '../context/FavorisContext'

export default function Detail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { estFavori, ajouterFavori, retirerFavori } = useFavoris()

  const [serie, setSerie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notePersonnelle, setNotePersonnelle] = useState(null)

  useEffect(() => {
    setLoading(true)
    setSerie(null)

    const timer = setTimeout(() => {
      const found = seriesData.find((s) => s.id === parseInt(id))
      setSerie(found || null)
      setLoading(false)
    }, 400)

    return () => clearTimeout(timer)
  }, [id])

  if (loading) return <Loader message="Chargement de la série..." />

  if (!serie) {
    return (
      <main className="page error-page">
        <div className="error-state">
          <span className="error-state__code">404</span>
          <h1>Série introuvable</h1>
          <p>La série avec l'identifiant <strong>#{id}</strong> n'existe pas dans notre catalogue.</p>
          <button className="btn btn--primary" onClick={() => navigate('/')}>
            ← Retour à l'accueil
          </button>
        </div>
      </main>
    )
  }

  const favori = estFavori(serie.id)

  const handleFavori = () => {
    favori ? retirerFavori(serie.id) : ajouterFavori(serie)
  }

  const noteAffichee = notePersonnelle ?? serie.note

  return (
    <main className="page detail">
      <button className="btn-back" onClick={() => navigate('/')}>
        ← Retour
      </button>

      <div className="detail__layout">
        <div className="detail__poster-col">
          <div className="detail__poster-wrapper">
            <img
              src={serie.image}
              alt={`Affiche de ${serie.titre}`}
              className="detail__poster"
            />
            {serie.enCours && <span className="badge badge--encours badge--lg">En cours</span>}
          </div>

          <button
            className={`btn btn--favori-detail ${favori ? 'btn--favori-active' : ''}`}
            onClick={handleFavori}
          >
            {favori ? '♥ Retirer des favoris' : '♡ Ajouter aux favoris'}
          </button>
        </div>

        <div className="detail__info-col">
          <div className="detail__genres">
            {serie.genre.map((g) => (
              <span key={g} className="tag tag--lg">{g}</span>
            ))}
          </div>

          <h1 className="detail__titre">{serie.titre}</h1>

          <div className="detail__meta">
            <span className="detail__chaine">{serie.chaine}</span>
            <span className="detail__sep">·</span>
            <span>{serie.annee}</span>
            <span className="detail__sep">·</span>
            <span>{serie.saisons} saison{serie.saisons > 1 ? 's' : ''}</span>
          </div>

          <div className="detail__rating-section">
            <p className="detail__rating-label">Note du public</p>
            <StarRating note={serie.note} />

            <p className="detail__rating-label" style={{ marginTop: '1rem' }}>Votre note</p>
            <StarRating
              note={notePersonnelle ?? 0}
              interactive={true}
              onRate={(n) => setNotePersonnelle(n)}
            />
            {notePersonnelle && (
              <p className="detail__your-rating">Vous avez noté cette série {notePersonnelle}/5</p>
            )}
          </div>

          <div className="detail__synopsis">
            <h2 className="detail__section-title">Synopsis</h2>
            <p>{serie.synopsis}</p>
          </div>

          <div className="detail__acteurs">
            <h2 className="detail__section-title">Acteurs principaux</h2>
            <div className="acteurs-list">
              {serie.acteurs.map((acteur) => (
                <span key={acteur} className="acteur-chip">{acteur}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
