import { FaFacebookF, FaTwitter, FaWhatsapp, FaLinkedinIn, FaYoutube } from 'react-icons/fa'
import { brand, footerLinks, socials } from '../data'

export const socialList = [
  { key: 'facebook', Icon: FaFacebookF },
  { key: 'twitter', Icon: FaTwitter },
  { key: 'whatsapp', Icon: FaWhatsapp },
  { key: 'linkedin', Icon: FaLinkedinIn },
  { key: 'youtube', Icon: FaYoutube },
]

export default function Footer() {
  return (
    <footer>
      <div className="footer">
        <div className="container footer-grid">
          <div className="foot-col">
            <img src={brand.logo} alt={brand.name} className="foot-logo" />
            <h4>Address &amp; Contact Info</h4>
            <p>{brand.address}</p>
            <p><b>Phone:</b> <a href={`tel:${brand.phoneLink}`}>{brand.phone}</a></p>
            <p><b>Email:</b> <a href={`mailto:${brand.email}`}>{brand.email}</a></p>
          </div>
          <div className="foot-col">
            <h4>Support &amp; Help</h4>
            <ul className="foot-links">
              {footerLinks.map((l) => <li key={l}><a href="#">{l}</a></li>)}
            </ul>
          </div>
          <div className="foot-col">
            <h4>Follow With Us</h4>
            <p>Join us on social media for information and updates</p>
            <ul className="foot-social">
              {socialList.map(({ key, Icon }) => (
                <li key={key}>
                  <a href={socials[key]} className={`s-${key}`} target="_blank" rel="noreferrer" aria-label={key}><Icon /></a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="copy">
        <p>Copyright ©{new Date().getFullYear()} {brand.name} Holidays &amp; Travels - All Rights Reserved</p>
      </div>
    </footer>
  )
}
