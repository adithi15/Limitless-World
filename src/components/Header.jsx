import { useState } from 'react'
import { FiMenu, FiX, FiMapPin, FiPhone, FiChevronDown } from 'react-icons/fi'
import { brand, menu } from '../data'

export default function Header({ onCustomize }) {
  const [open, setOpen] = useState(false)

  return (
    <header>
      {/* Top contact strip */}
      <div className="topbar">
        <div className="container topbar-inner">
          <ul className="topbar-left">
            <li><FiMapPin /> <span>Contact: {brand.address}</span></li>
            <li><FiPhone /> <span>Phone: <a href={`tel:${brand.phoneLink}`}>{brand.phone}</a></span></li>
          </ul>
          <ul className="topbar-right">
            <li><button className="tb-btn tb-customize" onClick={onCustomize}>Customize</button></li>
            <li><a className="tb-btn tb-signin" href="#">Sign In</a></li>
            <li><a className="tb-btn tb-signup" href="#">Sign Up</a></li>
          </ul>
        </div>
      </div>

      {/* Main nav */}
      <div className="navbar">
        <div className="container navbar-inner">
          <a href="#" className="logo">
            <img src={brand.logo} alt={brand.name} />
            <span className="logo-text">{brand.name}</span>
          </a>

          <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <FiX /> : <FiMenu />}
          </button>

          <nav className={`main-menu ${open ? 'open' : ''}`}>
            <ul>
              {menu.map((m) => (
                <li key={m.title} className={m.items.length ? 'has-drop' : ''}>
                  <a href="#">
                    {m.title} {m.items.length > 0 && <FiChevronDown className="caret" />}
                  </a>
                  {m.items.length > 0 && (
                    <div className={`dropdown ${m.items.length > 6 ? 'mega' : ''}`}>
                      <h4>{m.title}</h4>
                      <ul>
                        {m.items.map((i) => (
                          <li key={i}><a href="#">{i}</a></li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  )
}
