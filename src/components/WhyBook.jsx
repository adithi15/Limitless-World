import { brand, whyBook } from '../data'

export default function WhyBook() {
  return (
    <section className="container why-book">
      <h2 className="page-title">{brand.name.toUpperCase()} - Domestic &amp; International Tour Packages</h2>
      <div className="why-desc">
        <p><strong>Why Book With Us?</strong></p>
        <p>{whyBook.intro}</p>
        {whyBook.points.map((p) => (
          <p key={p.title}><strong>{p.title}:</strong> {p.text}</p>
        ))}
      </div>
    </section>
  )
}
