import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Button, Image, Card, CardBody, Chip } from "@heroui/react"
import { getCountryByCode } from '../services/countriesApi'

function fmt(n) {
  if (n == null) return '—'
  return n.toLocaleString('fr-FR')
}

function InfoItem({ label, value }) {
  return (
    <div className="flex flex-col gap-0.5">
      <label className="text-[10px] text-[#a09d99] uppercase tracking-wider">{label}</label>
      <span className="text-sm font-medium text-[#1a1815]">{value || '—'}</span>
    </div>
  )
}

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

  if (loading) return <div className="container mx-auto px-6 py-20 flex justify-center items-center"><div className="spinner" /></div>

  if (error || !country) return (
    <div className="container mx-auto px-6 py-20">
      <div className="text-center">
        <div className="text-4xl mb-4">⚠️</div>
        <p className="text-[#6b6760]">{error || 'Pays introuvable.'}</p>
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
    <div className="container mx-auto px-6 py-12">
      <Button
        as={Link}
        to="/"
        variant="bordered"
        radius="none"
        size="sm"
        className="mb-10 border-[#dedad4] text-[#6b6760] bg-white hover:border-[#1e40af] hover:text-[#1e40af]"
      >
        ← Retour
      </Button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <Image
          src={country.flags?.svg}
          alt={`Drapeau ${name}`}
          radius="none"
          className="w-full border-1 border-[#dedad4] object-cover aspect-[3/2]"
        />

        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-3xl font-extrabold uppercase tracking-tighter">{name}</h1>
            <Button
              onPress={() => onToggleFav(country.cca3)}
              variant={isFav ? "solid" : "bordered"}
              color={isFav ? "danger" : "default"}
              radius="none"
              size="sm"
              className={isFav ? "bg-[#c0392b]" : "border-[#dedad4] text-[#6b6760] bg-white"}
            >
              {isFav ? '♥ Favori' : '♡ Ajouter'}
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12">
            <InfoItem label="Capitale" value={capital} />
            <InfoItem label="Région" value={region} />
            <InfoItem label="Sous-région" value={subregion} />
            <InfoItem label="Population" value={population} />
            <InfoItem label="Superficie" value={area} />
            <InfoItem label="Domaine (.tld)" value={tld} />
            <InfoItem label="Langue(s)" value={languages} />
            <InfoItem label="Monnaie(s)" value={currencies} />
          </div>

          {country.borders?.length > 0 && (
            <div className="flex flex-col gap-3">
              <label className="text-[10px] text-[#a09d99] uppercase tracking-wider">Pays frontaliers</label>
              <div className="flex flex-wrap gap-2">
                {country.borders.map(b => (
                  <Button
                    key={b}
                    as={Link}
                    to={`/country/${b}`}
                    size="sm"
                    variant="bordered"
                    radius="none"
                    className="border-[#dedad4] text-xs px-3 h-7 min-w-[60px] text-[#6b6760] hover:border-[#1e40af] hover:text-[#1e40af] bg-white"
                  >
                    {borderNames[b] ?? b}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
