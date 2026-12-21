// Package page ka poora data. Alag file taaki home page par yeh bada JSON load na ho.
import packageDetails from './packageDetails.json'
import { brand, defaultDetails, findPackage } from './data'

export function getPackage(slug) {
  const p = findPackage(slug)
  if (!p) return null
  const fill = (v) =>
    typeof v === 'string' ? v.replace(/\{brand\}/g, brand.name)
    : Array.isArray(v) ? v.map(fill)
    : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fill(x)]))
    : v
  const own = fill(packageDetails[slug] || {})
  return { ...p, details: { ...defaultDetails, ...own, ...(p.details || {}) } }
}
