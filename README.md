# 🎬 SerieSN Explorer

Application web React dédiée à la découverte des séries sénégalaises.

---

## 📸 Fonctionnalités

- **Catalogue** de 14 séries sénégalaises avec image, titre, chaîne, note et genres
- **Recherche en temps réel** par titre
- **Filtres** par genre et par chaîne
- **Compteur de résultats** dynamique
- **Page Détail** avec synopsis, acteurs, saisons, note du public
- **Notation interactive** ⭐ : évaluez vous-même chaque série
- **Favoris** : ajoutez/retirez des séries avec persistance localStorage
- **Badge** compteur de favoris dans la navbar
- **Pagination** : bouton "Voir plus" sur l'accueil
- **Mode sombre/clair** avec persistance localStorage
- **Design responsive** mobile/tablette/desktop

---

## 🛠️ Installation

```bash
# Cloner le dépôt
git clone https://github.com/VOTRE_USERNAME/seriesn-explorer.git
cd seriesn-explorer

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

L'application sera disponible sur `http://localhost:5173`

---

## 🏗️ Architecture

```
src/
├── components/
│   ├── Navbar.jsx        # Navigation sticky avec badge favoris
│   ├── SerieCard.jsx     # Carte série réutilisable
│   ├── SearchBar.jsx     # Barre de recherche
│   ├── FilterBar.jsx     # Filtres genre + chaîne
│   ├── StarRating.jsx    # Étoiles de notation (interactif)
│   └── Loader.jsx        # Spinner de chargement
├── context/
│   └── FavorisContext.jsx # Context API : favoris + dark mode
├── data/
│   └── series.json       # 14 séries sénégalaises (local, sans API)
├── pages/
│   ├── Accueil.jsx       # Route /
│   ├── Detail.jsx        # Route /serie/:id
│   └── Favoris.jsx       # Route /favoris
├── App.jsx               # Router + Provider
├── main.jsx              # Point d'entrée
└── styles.css            # Design system complet
```

---

## ⚛️ Concepts React utilisés

| Concept | Utilisation |
|---|---|
| Composants | 6 composants réutilisables distincts |
| Props | Passage parent → enfant dans toute l'app |
| useState | Recherche, filtres, chargement, notes personnelles |
| useEffect | Chargement de la série sur la page Detail |
| useMemo | Optimisation du filtrage des séries |
| React Router | 3 routes : /, /serie/:id, /favoris |
| Context API | FavorisContext partagé sur toutes les pages |
| localStorage | Persistance favoris + préférence dark mode |

---

## 🎯 Bonus implémentés

- ✅ **+3 pts** — Persistance localStorage (favoris + dark mode)
- ✅ **+3 pts** — Mode sombre/clair via Context
- ✅ **+2 pts** — Bouton "Voir plus" (pagination)
- ✅ **+2 pts** — StarRating interactif (clic pour noter)

---

## 🚀 Technologies

- [React 18](https://react.dev/)
- [Vite 5](https://vitejs.dev/)
- [React Router DOM 6](https://reactrouter.com/)
- Données locales JSON (0 dépendance API externe)

---

Projet réalisé dans le cadre du cours React.js — CCP Web/Mobile — ISEP Diamniadio  
Encadrant : Mr T. Diallo
