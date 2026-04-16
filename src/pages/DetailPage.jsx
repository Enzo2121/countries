import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getCountryByCode } from '../services/countriesApi'

function fmt(n) {
  if (n == null) return '—'
  return n.toLocaleString('fr-FR')
}

function InfoItem({ label, value }) {
  return (
    <div className="detail-info-item">
      <label>{label}</label>
      <span>{value || '—'}</span>
    </div>
  )
}

// Cache border country names to avoid re-fetching
const borderCache = {}

export default function DetailPage({ favorites, onToggleFav }) {
  const { code } = useParams()
  const [country, setCountry] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [borderNames, setBorderNames] = useState({})

  useEffect(() => {
    setLoading(true)
    setCountry(null)
    setBorderNames({})

    getCountryByCode(code)
      .then(data => {
        setCountry(data)
        return data
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [code])

  // Fetch border country codes → names
  useEffect(() => {
    if (!country?.borders?.length) return

    const toFetch = country.borders.filter(b => !borderCache[b])

    Promise.all(
      toFetch.map(b =>
        getCountryByCode(b)
          .then(d => { borderCache[b] = d.name?.common; return [b, d.name?.common] })
          .catch(() => [b, b])
      )
    ).then(results => {
      const map = { ...borderCache }
      results.forEach(([code, name]) => { map[code] = name })
      setBorderNames(map)
    })
  }, [country])

  if (loading) return <div className="container"><div className="spinner" /></div>

  if (error || !country) return (
    <div className="container">
      <div className="empty">
        <div style={{ fontSize: '2rem' }}>⚠️</div>
        <p>{error || 'Pays introuvable.'}</p>
      </div>
    </div>
  )

  const name = country.name?.common ?? '—'
  const capital = country.capital?.[0] ?? '—'
  const region = country.region ?? '—'
  const subregion = country.subregion ?? '—'
  const population = fmt(country.population)
  const area = country.area != null ? fmt(Math.round(country.area)) + ' km²' : '—'
  const languages = country.languages ? Object.values(country.languages).join(', ') : '—'
  const currencies = country.currencies
    ? Object.values(country.currencies).map(c => `${c.name} (${c.symbol ?? ''})`).join(', ')
    : '—'
  const tld = country.tld?.join(', ') ?? '—'
  const isFav = favorites.includes(country.cca3)

  return (
    <div className="container">
      <div className="detail-page">
        <Link to="/" className="detail-back">← Retour</Link>

        <div className="detail-grid">
          {/* Left: flag */}
          <div>
            <img
              className="detail-flag"
              src={country.flags?.svg}
              alt={`Drapeau ${name}`}
            />
          </div>

          {/* Right: info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <h1 className="detail-name" style={{ margin: 0 }}>{name}</h1>
              <button
                id="detail-fav-btn"
                onClick={() => onToggleFav(country.cca3)}
                style={{
                  background: isFav ? 'var(--danger-light)' : 'var(--surface)',
                  border: `1px solid ${isFav ? 'var(--danger)' : 'var(--border)'}`,
                  borderRadius: 0,
                  padding: '0.375rem 0.75rem',
                  fontSize: '0.875rem',
                  color: isFav ? 'var(--danger)' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  fontFamily: 'var(--font)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                  flexShrink: 0,
                }}
              >
                {isFav ? '♥ Favori' : '♡ Ajouter'}
              </button>
            </div>

            <div className="detail-info-grid">
              <InfoItem label="Capitale" value={capital} />
              <InfoItem label="Région" value={region} />
              <InfoItem label="Sous-région" value={subregion} />
              <InfoItem label="Population" value={population} />
              <InfoItem label="Superficie" value={area} />
              <InfoItem label="Domaine (.tld)" value={tld} />
              <InfoItem label="Langue(s)" value={languages} />
              <InfoItem label="Monnaie(s)" value={currencies} />
            </div>

            {/* Borders */}
            {country.borders?.length > 0 && (
              <div>
                <p className="detail-section-title">Pays frontaliers</p>
                <div className="borders-list">
                  {country.borders.map(b => (
                    <Link key={b} to={`/country/${b}`} className="border-tag">
                      {borderNames[b] ?? b}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
