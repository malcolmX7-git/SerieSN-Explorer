import { createContext, useContext, useState, useEffect } from 'react'

const FavorisContext = createContext()

export function FavorisProvider({ children }) {
  const [favoris, setFavoris] = useState(() => {
    try {
      const saved = localStorage.getItem('seriesn-favoris')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('seriesn-darkmode') === 'true'
    } catch {
      return false
    }
  })

  useEffect(() => {
    localStorage.setItem('seriesn-favoris', JSON.stringify(favoris))
  }, [favoris])

  useEffect(() => {
    localStorage.setItem('seriesn-darkmode', darkMode)
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  const ajouterFavori = (serie) => {
    setFavoris((prev) => {
      if (prev.find((s) => s.id === serie.id)) return prev
      return [...prev, serie]
    })
  }

  const retirerFavori = (id) => {
    setFavoris((prev) => prev.filter((s) => s.id !== id))
  }

  const estFavori = (id) => favoris.some((s) => s.id === id)

  const toggleDarkMode = () => setDarkMode((prev) => !prev)

  return (
    <FavorisContext.Provider
      value={{ favoris, ajouterFavori, retirerFavori, estFavori, darkMode, toggleDarkMode }}
    >
      {children}
    </FavorisContext.Provider>
  )
}

export function useFavoris() {
  const context = useContext(FavorisContext)
  if (!context) throw new Error('useFavoris doit être utilisé dans FavorisProvider')
  return context
}
