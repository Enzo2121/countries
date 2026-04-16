import { useState, useEffect } from 'react'

const KEY = 'countries_favorites'

function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || []
  } catch {
    return []
  }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState(loadFavorites)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(favorites))
  }, [favorites])

  const toggle = (cca3) => {
    setFavorites(prev =>
      prev.includes(cca3) ? prev.filter(c => c !== cca3) : [...prev, cca3]
    )
  }

  const isFavorite = (cca3) => favorites.includes(cca3)

  return { favorites, toggle, isFavorite }
}
