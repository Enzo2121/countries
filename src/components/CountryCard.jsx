import { Link } from 'react-router-dom'

function formatPop(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M'
  if (n >= 1_000) return (n / 1_000).toFixed(0) + 'K'
  return n?.toString() ?? '—'
}

export default function CountryCard({ country, isFavorite, onToggleFav }) {
  const name = country.name?.common ?? '—'
  const capital = country.capital?.[0] ?? '—'
  const region = country.region ?? '—'
  const code = country.cca3

  const handleFav = (e) => {
    e.preventDefault()
    e.stopPropagation()
    onToggleFav(code)
  }

  return (
    <Link to={`/country/${code}`} className="card" id={`card-${code}`}>
      <img
        className="card__flag"
        src={country.flags?.svg}
        alt={`Drapeau ${name}`}
        loading="lazy"
      />
      <div className="card__body">
        <div className="card__name" title={name}>{name}</div>
        <div className="card__capital">{capital}</div>
        <div className="card__meta">
          <span className="badge">{region}</span>
          <button
            className={`fav-btn${isFavorite ? ' active' : ''}`}
            onClick={handleFav}
            aria-label={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
            title={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          >
            {isFavorite ? '♥' : '♡'}
          </button>
        </div>
      </div>
    </Link>
  )
}
