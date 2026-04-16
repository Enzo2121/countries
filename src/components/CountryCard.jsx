import { Link } from 'react-router-dom'
import { Card, CardBody, Image, Button, Badge } from "@heroui/react"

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
    <Card
      as={Link}
      to={`/country/${code}`}
      radius="none"
      shadow="sm"
      className="border-1 border-[#dedad4] hover:border-[#1e40af] transition-colors"
      id={`card-${code}`}
    >
      <Image
        removeWrapper
        alt={`Drapeau ${name}`}
        className="z-0 w-full h-[150px] object-cover"
        src={country.flags?.svg}
        radius="none"
      />
      <CardBody className="p-4 gap-1">
        <h4 className="font-bold text-medium truncate" title={name}>{name}</h4>
        <p className="text-small text-[#6b6760] truncate">{capital}</p>
        <div className="flex items-center justify-between mt-2">
           <span className="text-[10px] uppercase tracking-wider border-1 border-[#dedad4] px-2 py-0.5 text-[#a09d99]">
            {region}
           </span>
          <Button
            isIconOnly
            size="sm"
            variant="light"
            onClick={handleFav}
            aria-label={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
            className={isFavorite ? "text-[#c0392b]" : "text-[#a09d99]"}
          >
            {isFavorite ? '♥' : '♡'}
          </Button>
        </div>
      </CardBody>
    </Card>
  )
}
