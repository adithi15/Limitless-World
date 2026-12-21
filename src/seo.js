// SEO: title / description / canonical - app (browser) aur build (prerender) dono use karte hain
export const SITE_URL = 'https://www.limitlessworld.in'
export const SITE_NAME = 'Limitless World & Holidays'

export const HOME_SEO = {
  title: 'Limitless World & Holidays | Tour Packages from Mumbai',
  description:
    'Mumbai tour operator for Goa, Kerala, Kashmir, Ladakh, Andaman, Thailand, Singapore & more. Holiday, honeymoon & educational tours. Call +91 90220 52346.',
  image: '/og-image.jpg',
}

const clip = (s, n = 158) => {
  const t = String(s || '').replace(/\s+/g, ' ').trim()
  return t.length <= n ? t : t.slice(0, n - 1).replace(/[\s,.;:-]+\S*$/, '') + '…'
}

const rupees = (n) => '₹' + Number(n).toLocaleString('en-IN')

export function packageSeo(p) {
  const d = p.details || {}
  const dur = d.duration || p.duration || ''
  const title = `${p.title} – from ${rupees(p.price)} | Limitless World`
  const lead = `${p.title}${dur ? ', ' + dur : ''} tour package from ${rupees(p.price)} per person by ${SITE_NAME}, Mumbai.`
  return {
    title,
    description: clip(lead + ' ' + (d.description || '')),
    image: p.image || HOME_SEO.image,
    path: '/package/' + p.slug,
  }
}

// Browser mein page badalne pe head tags update karo
export function applySeo({ title, description, image, path = '/' }) {
  if (typeof document === 'undefined') return
  document.title = title
  const set = (sel, attr, val) => {
    let el = document.head.querySelector(sel)
    if (!el) {
      el = document.createElement(sel.startsWith('link') ? 'link' : 'meta')
      const m = sel.match(/\[(name|property|rel)="([^"]+)"\]/)
      el.setAttribute(m[1], m[2])
      document.head.appendChild(el)
    }
    el.setAttribute(attr, val)
  }
  const url = SITE_URL + path
  const img = image.startsWith('http') ? image : SITE_URL + image
  set('meta[name="description"]', 'content', description)
  set('link[rel="canonical"]', 'href', url)
  set('meta[property="og:title"]', 'content', title)
  set('meta[property="og:description"]', 'content', description)
  set('meta[property="og:url"]', 'content', url)
  set('meta[property="og:image"]', 'content', img)
  set('meta[name="twitter:title"]', 'content', title)
  set('meta[name="twitter:description"]', 'content', description)
  set('meta[name="twitter:image"]', 'content', img)
}
