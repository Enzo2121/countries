import { useMemo, useState } from 'react'
import CountryCard from '../components/CountryCard'
import Pagination from '../components/Pagination'

const PER_PAGE = 24

export default function FavoritesPage({ allCountries, favorites, onToggleFav }) {
  const [page, setPage] = useState(1)

  const favCountries = useMemo(() =>
    allCountries
      .filter(c => favorites.includes(c.cca3))
      .sort((a, b) => a.name?.common?.localeCompare(b.name?.common)),
    [allCountries, favorites]
  )

  const paginated = useMemo(() =>
    favCountries.slice((page - 1) * PER_PAGE, page * PER_PAGE),
    [favCountries, page]
  )

  return (
    <div className="container">
      <div className="fav-header">
        <h1>Mes favoris</h1>
        {favCountries.length > 0 && (
          <span className="fav-count">{favCountries.length}</span>
        )}
      </div>

      {favCountries.length === 0 ? (
        <div className="empty">
          <div style={{ fontSize: '2.5rem' }}>♡</div>
          <p>Aucun favori pour l'instant.</p>
          <p style={{ marginTop: '0.25rem', color: 'var(--text-muted)' }}>
            Cliquez sur le ♡ d'une carte pour ajouter un pays.
          </p>
        </div>
      ) : (
        <>
          <div className="countries-grid">
            {paginated.map(country => (
              <CountryCard
                key={country.cca3}
                country={country}
                isFavorite={true}
                onToggleFav={onToggleFav}
              />
            ))}
          </div>
          <Pagination
            page={page}
            total={favCountries.length}
            perPage={PER_PAGE}
            onChange={setPage}
          />
        </>
      )}
    </div>
  )
}
