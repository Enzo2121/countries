import { Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import DetailPage from './pages/DetailPage'
import FavoritesPage from './pages/FavoritesPage'
import { useFavorites } from './hooks/useFavorites'
import { getAllCountries } from './services/countriesApi'

export default function App() {
  const { favorites, toggle, isFavorite } = useFavorites()
  // We keep allCountries at App level so FavoritesPage can use it without re-fetching
  const [allCountries, setAllCountries] = useState([])

  useEffect(() => {
    getAllCountries().then(setAllCountries).catch(() => {})
  }, [])

  return (
    <>
      <Header favCount={favorites.length} />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                favorites={favorites}
                onToggleFav={toggle}
              />
            }
          />
          <Route
            path="/country/:code"
            element={
              <DetailPage
                favorites={favorites}
                onToggleFav={toggle}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <FavoritesPage
                allCountries={allCountries}
                favorites={favorites}
                onToggleFav={toggle}
              />
            }
          />
        </Routes>
      </main>
    </>
  )
}
