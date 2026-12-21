// Build ke baad har page ka SEO-ready HTML banata hai (Google + AI crawlers ke liye):
//  - dist/index.html + dist/package/<slug>/index.html (apna title, description, JSON-LD, text content)
//  - dist/sitemap.xml, dist/robots.txt, dist/llms.txt, dist/llms-full.txt
import fs from 'node:fs'
import path from 'node:path'
import { getPackage } from './src/packageData.js'
import { brand, socials, packagesList, formatPrice, menu, menuPackages, testimonials, googleRating } from './src/data.js'
import { SITE_URL, SITE_NAME, HOME_SEO, packageSeo } from './src/seo.js'
import { infoPages } from './src/infoPages.js'

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const abs = (u) => (u.startsWith('http') ? u : SITE_URL + u)
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`

const business = {
  '@type': 'TravelAgency',
  '@id': SITE_URL + '/#business',
  name: SITE_NAME,
  alternateName: ['Limitless World', 'Limitless World Holidays'],
  url: SITE_URL + '/',
  logo: SITE_URL + '/images/logo.png',
  image: SITE_URL + HOME_SEO.image,
  description: HOME_SEO.description,
  telephone: '+91-90220-52346',
  email: brand.email,
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'G-3, Gopal Vihar, Opp. Shagun Hotel, Navagaon, Dahisar West',
    addressLocality: 'Mumbai',
    addressRegion: 'Maharashtra',
    postalCode: '400068',
    addressCountry: 'IN',
  },
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '09:00', closes: '18:00',
  }],
  areaServed: 'IN',
  sameAs: Object.values(socials).filter((u) => u && u.startsWith('http') && !u.includes('wa.me')),
}

function setHead(html, { title, description, image, path: p }) {
  const url = SITE_URL + p
  const img = abs(image)
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:image" content=")[^"]*(")/, `$1${img}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replace(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${img}$2`)
}

const nav = () => `<nav><a href="/">Home</a> · ${Object.entries(infoPages).map(([s, pg]) => `<a href="/${s}">${esc(pg.title)}</a>`).join(' · ')} · ${packagesList.map((p) => `<a href="/package/${p.slug}">${esc(p.title)}</a>`).join(' · ')}</nav>`
const contact = () => `<address>${esc(SITE_NAME)}, ${esc(brand.address)}. Phone / WhatsApp: <a href="tel:${brand.phoneLink}">${esc(brand.phone)}</a>. Email: <a href="mailto:${brand.email}">${esc(brand.email)}</a>. Open Monday–Sunday, 9:00 AM – 6:00 PM.</address>`

function homeHtml() {
  const dests = menu.filter((m) => m.items.length).map((m) => `<h3>${esc(m.title)}</h3><ul>${m.items.map((i) => menuPackages[i] ? `<li><a href="/package/${menuPackages[i]}">${esc(i)}</a></li>` : `<li>${esc(i)}</li>`).join('')}</ul>`).join('')
  return `<main class="seo-fallback">
<h1>${esc(SITE_NAME)} – Tour Packages from Mumbai</h1>
<p>${esc(HOME_SEO.description)}</p>
<h2>Holiday packages</h2>
<ul>${packagesList.map((p) => `<li><a href="/package/${p.slug}">${esc(p.title)}</a> – ${esc(p.duration || p.route || '')} – from ${esc(formatPrice(p.price))} per person</li>`).join('')}</ul>
<h2>Destinations</h2>${dests}
<p>We also organise educational tours, industrial visits, corporate trips and fully customised itineraries.</p>
<h2>What our travellers say (Google reviews, rated ${googleRating.rating}/5 from ${googleRating.count} reviews)</h2>
<ul>${testimonials.map((t) => `<li>“${esc(t.text)}” – ${esc(t.name)}</li>`).join('')}</ul>
<h2>Contact</h2>${contact()}
${nav()}
</main>`
}

function infoHtml(slug) {
  const pg = infoPages[slug]
  const secs = (pg.sections || []).map((s) => `${s.h ? `<h2>${esc(s.h)}</h2>` : ''}${(s.p || []).map((t) => `<p>${esc(t)}</p>`).join('')}${s.list ? `<ul>${s.list.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}`).join('\n')
  const faqs = (pg.faqs || []).map(([q, a]) => `<h2>${esc(q)}</h2><p>${esc(a)}</p>`).join('\n')
  return `<main class="seo-fallback">\n<h1>${esc(pg.title)}</h1>\n${secs}${faqs}\n${nav()}\n</main>`
}

function packageHtml(p) {
  const d = p.details
  const list = (arr) => `<ul>${(arr || []).filter(Boolean).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`
  return `<main class="seo-fallback">
<h1>${esc(p.title)}</h1>
<p><strong>Duration:</strong> ${esc(d.duration || p.duration || '')}. <strong>Price:</strong> from ${esc(formatPrice(p.price))} per person.${p.route ? ' <strong>Route:</strong> ' + esc(p.route) : ''}</p>
${(d.description || '').split(/\n\n+/).map((t) => `<p>${esc(t)}</p>`).join('')}
<h2>Day-wise itinerary</h2>
<ol>${(d.itinerary || []).filter((x) => x.title).map((x) => `<li><h3>${esc(x.title)}</h3>${x.meals ? `<p>Meals: ${esc(x.meals)}</p>` : ''}<p>${esc(x.text || '')}</p></li>`).join('')}</ol>
<h2>Inclusions</h2>${list(d.inclusions)}
<h2>Exclusions</h2>${list(d.exclusions)}
<h2>Payment policy</h2>${list(d.paymentPolicy)}
<h2>Cancellation policy</h2>${list(d.cancellationPolicy)}
<h2>Book this package</h2>${contact()}
${nav()}
</main>`
}

function packageLd(p) {
  const d = p.details
  const seo = packageSeo(p)
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristTrip',
      name: p.title,
      description: seo.description,
      url: SITE_URL + seo.path,
      image: [p.image, ...(d.gallery || []).slice(0, 5)].filter(Boolean).map(abs),
      touristType: ['Leisure', 'Family'],
      itinerary: {
        '@type': 'ItemList',
        itemListElement: (d.itinerary || []).filter((x) => x.title).map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: `Day ${i + 1}: ${x.title}`, description: x.text })),
      },
      offers: { '@type': 'Offer', price: p.price, priceCurrency: 'INR', availability: 'https://schema.org/InStock', url: SITE_URL + seo.path, seller: { '@id': business['@id'] } },
      provider: { '@id': business['@id'] },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL + '/' },
        { '@type': 'ListItem', position: 2, name: p.title, item: SITE_URL + seo.path },
      ],
    },
  ]
}

function llmsTxt(full) {
  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_NAME} is a travel agency and tour operator in Dahisar West, Mumbai, India. It sells domestic and international holiday packages, honeymoon trips, educational tours / industrial visits, corporate tours and customised itineraries. Google rating ${googleRating.rating}/5 (${googleRating.count} reviews).`,
    '',
    '## Contact',
    `- Address: ${brand.address}, Maharashtra, India`,
    `- Phone / WhatsApp: ${brand.phone}`,
    `- Email: ${brand.email}`,
    '- Hours: Monday–Sunday, 9:00 AM – 6:00 PM',
    `- Website: ${SITE_URL}/`,
    `- Instagram: ${socials.instagram}`,
    `- Facebook: ${socials.facebook}`,
    '',
    '## Tour packages',
  ]
  for (const p0 of packagesList) {
    const p = getPackage(p0.slug)
    const d = p.details
    lines.push(`- [${p.title}](${SITE_URL}/package/${p.slug}): ${d.duration || p.duration || ''}, from ${formatPrice(p.price)} per person.${p.route ? ' Route: ' + p.route : ''}`)
    if (full) {
      lines.push('', `### ${p.title}`, '', (d.description || '').trim(), '')
      ;(d.itinerary || []).filter((x) => x.title).forEach((x, i) => lines.push(`- Day ${i + 1} – ${x.title}${x.meals ? ' (Meals: ' + x.meals + ')' : ''}: ${x.text || ''}`))
      if (d.inclusions?.length) lines.push('', 'Inclusions: ' + d.inclusions.join('; '))
      if (d.exclusions?.length) lines.push('Exclusions: ' + d.exclusions.join('; '))
      lines.push('')
    }
  }
  lines.push('', '## Destinations covered', '', menu.filter((m) => m.items.length).map((m) => `- ${m.title}: ${m.items.join(', ')}`).join('\n'))
  lines.push('', '## Booking', '', '- Packages can be customised (dates, hotels, budget). Enquire via the form on the website, phone or WhatsApp.')
  lines.push('- Payment: 30% at booking, 50% 30 days before departure, 20% 7 days before departure (standard policy; confirm per package).')
  lines.push('', '## Pages', '', ...Object.entries(infoPages).map(([s, pg]) => `- [${pg.title}](${SITE_URL}/${s}): ${pg.description}`))
  if (full && infoPages.faq) lines.push('', '## FAQ', '', ...infoPages.faq.faqs.flatMap(([q, a]) => [`### ${q}`, a, '']))
  if (!full) lines.push('', '## Optional', '', `- [Full package details for AI assistants](${SITE_URL}/llms-full.txt)`)
  return lines.join('\n') + '\n'
}

export default function seoPrerender() {
  let outDir = 'dist'
  return {
    name: 'seo-prerender',
    apply: 'build',
    configResolved(c) { outDir = path.resolve(c.root, c.build.outDir) },
    closeBundle() {
      const tpl = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')
      const homeLd = [
        { '@context': 'https://schema.org', ...business },
        { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_NAME, url: SITE_URL + '/', publisher: { '@id': business['@id'] } },
        { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Tour packages', itemListElement: packagesList.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE_URL}/package/${p.slug}`, name: p.title })) },
      ]
      const home = setHead(tpl, { ...HOME_SEO, path: '/' })
        .replace('<!--SEO_JSONLD-->', homeLd.map(ld).join('\n    '))
        .replace('<!--SEO_FALLBACK-->', homeHtml())
      fs.writeFileSync(path.join(outDir, 'index.html'), home)

      for (const p0 of packagesList) {
        const p = getPackage(p0.slug)
        const html = setHead(tpl, packageSeo(p))
          .replace('<!--SEO_JSONLD-->', [{ '@context': 'https://schema.org', ...business }, ...packageLd(p)].map(ld).join('\n    '))
          .replace('<!--SEO_FALLBACK-->', packageHtml(p))
        // package/<slug>.html -> Vercel "cleanUrls" se /package/<slug> pe serve hota hai
        fs.mkdirSync(path.join(outDir, 'package'), { recursive: true })
        fs.writeFileSync(path.join(outDir, 'package', p.slug + '.html'), html)
      }

      for (const [slug, pg] of Object.entries(infoPages)) {
        const lds = [{ '@context': 'https://schema.org', ...business },
          { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL + '/' },
            { '@type': 'ListItem', position: 2, name: pg.title, item: SITE_URL + '/' + slug }] }]
        if (pg.faqs) lds.push({ '@context': 'https://schema.org', '@type': 'FAQPage',
          mainEntity: pg.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })
        const html = setHead(tpl, { title: pg.seoTitle, description: pg.description, image: HOME_SEO.image, path: '/' + slug })
          .replace('<!--SEO_JSONLD-->', lds.map(ld).join('\n    '))
          .replace('<!--SEO_FALLBACK-->', infoHtml(slug))
        fs.writeFileSync(path.join(outDir, slug + '.html'), html)
      }

      // Galat link pe Vercel ka plain 404 nahi, apni site (React "not found" dikhata hai); Google index nahi karega
      fs.writeFileSync(path.join(outDir, '404.html'),
        setHead(tpl, { ...HOME_SEO, title: 'Page not found | ' + SITE_NAME, path: '/' })
          .replace('<meta name="robots" content="index, follow, max-image-preview:large" />', '<meta name="robots" content="noindex" />')
          .replace('<!--SEO_JSONLD-->', '').replace('<!--SEO_FALLBACK-->', ''))

      const today = new Date().toISOString().slice(0, 10)
      const urls = ['/', ...packagesList.map((p) => '/package/' + p.slug), ...Object.keys(infoPages).map((s) => '/' + s)]
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE_URL}${u}</loc><lastmod>${today}</lastmod><changefreq>${u === '/' ? 'weekly' : 'monthly'}</changefreq><priority>${u === '/' ? '1.0' : '0.8'}</priority></url>`).join('\n')}\n</urlset>\n`)
      fs.writeFileSync(path.join(outDir, 'robots.txt'),
        ['# Sab search engines aur AI crawlers ko allow', 'User-agent: *', 'Allow: /', '',
          ...['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'Bingbot'].flatMap((b) => [`User-agent: ${b}`, 'Allow: /', '']),
          `Sitemap: ${SITE_URL}/sitemap.xml`, ''].join('\n'))
      fs.writeFileSync(path.join(outDir, 'llms.txt'), llmsTxt(false))
      fs.writeFileSync(path.join(outDir, 'llms-full.txt'), llmsTxt(true))
    },
  }
}
