// "Top <span>Tour Packages</span>" style heading
export default function SectionTitle({ plain, accent, after = '', sub }) {
  return (
    <div className="spe-title">
      <h2>
        {plain} <span>{accent}</span>{after}
      </h2>
      <div className="title-line"><i /><b /><i /></div>
      {sub && <p className="spe-sub">{sub}</p>}
    </div>
  )
}
