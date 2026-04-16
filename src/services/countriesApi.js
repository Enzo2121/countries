// Base URL for REST Countries API
const BASE_URL = 'https://restcountries.com/v3.1'

// REST Countries API allows max 10 fields per request
const FIELDS = 'name,flags,capital,region,population,cca3,borders,languages,currencies,area'

// Extended fields for detail page (10 max)
const DETAIL_FIELDS = 'name,flags,capital,region,subregion,population,area,languages,borders,tld'

/**
 * Fetch all countries (with selected fields for performance)
 */
export async function getAllCountries() {
  const res = await fetch(`${BASE_URL}/all?fields=${FIELDS}`)
  if (!res.ok) throw new Error('Failed to fetch countries')
  return res.json()
}

/**
 * Search countries by name
 */
export async function getCountriesByName(name) {
  const res = await fetch(`${BASE_URL}/name/${encodeURIComponent(name)}?fields=${FIELDS}`)
  if (res.status === 404) return []
  if (!res.ok) throw new Error('Search failed')
  return res.json()
}

/**
 * Get countries by region
 */
export async function getCountriesByRegion(region) {
  const res = await fetch(`${BASE_URL}/region/${encodeURIComponent(region)}?fields=${FIELDS}`)
  if (!res.ok) throw new Error('Failed to fetch region')
  return res.json()
}

/**
 * Get a single country by alpha code (cca3)
 */
export async function getCountryByCode(code) {
  const res = await fetch(`${BASE_URL}/alpha/${encodeURIComponent(code)}?fields=${DETAIL_FIELDS}`)
  if (!res.ok) throw new Error('Country not found')
  const data = await res.json()
  return Array.isArray(data) ? data[0] : data
}
