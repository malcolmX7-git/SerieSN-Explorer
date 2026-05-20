import { useState, useMemo } from 'react'
import seriesData from '../data/series.json'
import SerieCard from '../components/SerieCard'
import SearchBar from '../components/SearchBar'
import FilterBar from '../components/FilterBar'

export default function Accueil() {
  const [recherche, setRecherche] = useState('')
  const [genreActif, setGenreActif] = useState('Tous')
  const [chaineActive, setChaineActive] = useState('Toutes')
  const [page, setPage] = useState(1)
  const PAR_PAGE = 8

  const seriesFiltrees = useMemo(() => {
    return seriesData.filter((serie) => {
      const matchRecherche = serie.titre
        .toLowerCase()
        .includes(recherche.toLowerCase())
      const matchGenre =
        genreActif === 'Tous' || serie.genre.includes(genreActif)
      const matchChaine =
        chaineActive === 'Toutes' || serie.chaine === chaineActive
      return matchRecherche && matchGenre && matchChaine
    })
  }, [recherche, genreActif, chaineActive])

  const seriesAffichees = seriesFiltrees.slice(0, page * PAR_PAGE)
  const hasMore = seriesAffichees.length < seriesFiltrees.length

  const resetFiltres = () => {
    setRecherche('')
    setGenreActif('Tous')
    setChaineActive('Toutes')
    setPage(1)
  }

  const handleFilterChange = (setter) => (value) => {
    setter(value)
    setPage(1)
  }

  return (
    <main className="page accueil">
      <section className="accueil__hero">
        <h1 className="accueil__title">
          Découvrez les <span className="accent">séries sénégalaises</span>
        </h1>
        <p className="accueil__subtitle">
          {seriesData.length} séries · Du drame à la comédie, de RTS1 à Canal+
        </p>
      </section>

      <div className="accueil__controls">
        <SearchBar value={recherche} onChange={handleFilterChange(setRecherche)} />
        <FilterBar
          genreActif={genreActif}
          chaineActive={chaineActive}
          onGenreChange={handleFilterChange(setGenreActif)}
          onChaineChange={handleFilterChange(setChaineActive)}
        />
      </div>

      <div className="resultats-info">
        <span>
          {seriesFiltrees.length === 0
            ? 'Aucune série trouvée'
            : `${seriesFiltrees.length} série${seriesFiltrees.length > 1 ? 's' : ''} trouvée${seriesFiltrees.length > 1 ? 's' : ''}`}
        </span>
        {(recherche || genreActif !== 'Tous' || chaineActive !== 'Toutes') && (
          <button className="btn-reset" onClick={resetFiltres}>
            Réinitialiser les filtres
          </button>
        )}
      </div>

      {seriesFiltrees.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state__icon">🔍</span>
          <h2>Aucun résultat</h2>
          <p>Essayez d'autres mots-clés ou filtres.</p>
          <button className="btn btn--primary" onClick={resetFiltres}>
            Voir toutes les séries
          </button>
        </div>
      ) : (
        <>
          <div className="series-grid">
            {seriesAffichees.map((serie) => (
              <SerieCard key={serie.id} serie={serie} />
            ))}
          </div>

          {hasMore && (
            <div className="voir-plus">
              <button className="btn btn--outline" onClick={() => setPage((p) => p + 1)}>
                Voir plus · {seriesFiltrees.length - seriesAffichees.length} restante{seriesFiltrees.length - seriesAffichees.length > 1 ? 's' : ''}
              </button>
            </div>
          )}
        </>
      )}
    </main>
  )
}
