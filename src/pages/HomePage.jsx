import { useState, useEffect, useMemo, useCallback } from 'react'
import { getAllCountries } from '../services/countriesApi'
import CountryCard from '../components/CountryCard'
import Toolbar from '../components/Toolbar'
import Pagination from '../components/Pagination'

const PER_PAGE = 24

function applyFiltersAndSort(countries, { search, region, sort, showFavOnly, favorites }) {
  let list = [...countries]

  if (showFavOnly) {
    list = list.filter(c => favorites.includes(c.cca3))
  }

  if (region) {
    list = list.filter(c => c.region === region)
  }

  if (search.trim()) {
    const q = search.trim().toLowerCase()
    list = list.filter(c =>
      c.name?.common?.toLowerCase().includes(q) ||
      c.capital?.[0]?.toLowerCase().includes(q)
    )
  }

  list.sort((a, b) => {
    switch (sort) {
      case 'name-asc': return a.name?.common?.localeCompare(b.name?.common)
      case 'name-desc': return b.name?.common?.localeCompare(a.name?.common)
      case 'pop-desc': return (b.population ?? 0) - (a.population ?? 0)
      case 'pop-asc': return (a.population ?? 0) - (b.population ?? 0)
      default: return 0
    }
  })

  return list
}

export default function HomePage({ favorites, onToggleFav }) {
  const [allCountries, setAllCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [search, setSearch] = useState('')
  const [region, setRegion] = useState('')
  const [sort, setSort] = useState('name-asc')
  const [showFavOnly, setShowFavOnly] = useState(false)
  const [page, setPage] = useState(1)

  useEffect(() => {
    getAllCountries()
      .then(setAllCountries)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  // Reset to page 1 on any filter change
  const handleSearch = useCallback((v) => { setSearch(v); setPage(1) }, [])
  const handleRegion = useCallback((v) => { setRegion(v); setPage(1) }, [])
  const handleSort   = useCallback((v) => { setSort(v);   setPage(1) }, [])
  const handleFavOnly = useCallback(() => { setShowFavOnly(p => !p); setPage(1) }, [])

  const filtered = useMemo(() =>
    applyFiltersAndSort(allCountries, { search, region, sort, showFavOnly, favorites }),
    [allCountries, search, region, sort, showFavOnly, favorites]
  )

  const paginated = useMemo(() =>
    filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE),
    [filtered, page]
  )

  if (loading) return (
    <div className="container">
      <Toolbar
        search={search} onSearch={handleSearch}
        region={region} onRegion={handleRegion}
        sort={sort} onSort={handleSort}
        showFavOnly={showFavOnly} onToggleFavOnly={handleFavOnly}
      />
      <div className="spinner" />
    </div>
  )

  if (error) return (
    <div className="container">
      <div className="empty">
        <div style={{ fontSize: '2rem' }}>⚠️</div>
        <p>Erreur : {error}</p>
      </div>
    </div>
  )

  return (
    <div className="container">
      <Toolbar
        search={search} onSearch={handleSearch}
        region={region} onRegion={handleRegion}
        sort={sort} onSort={handleSort}
        showFavOnly={showFavOnly} onToggleFavOnly={handleFavOnly}
      />

      <p className="results-info">
        {filtered.length} pays
        {search && ` pour « ${search} »`}
        {region && ` en ${region}`}
      </p>

      {paginated.length === 0 ? (
        <div className="empty">
          <div style={{ fontSize: '2rem' }}>🔭</div>
          <p>Aucun pays trouvé.</p>
        </div>
      ) : (
        <div className="countries-grid">
          {paginated.map(country => (
            <CountryCard
              key={country.cca3}
              country={country}
              isFavorite={favorites.includes(country.cca3)}
              onToggleFav={onToggleFav}
            />
          ))}
        </div>
      )}

      <Pagination
        page={page}
        total={filtered.length}
        perPage={PER_PAGE}
        onChange={setPage}
      />
    </div>
  )
}
