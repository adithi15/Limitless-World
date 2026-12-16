import { socials } from '../data'
import { socialList } from './Footer'

// Left side fixed social bar (original site jaisa)
export default function ShareFloat() {
  return (
    <div className="icon-float">
      <ul>
        <li><span className="sh">Share</span></li>
        {socialList.map(({ key, Icon }) => (
          <li key={key}>
            <a href={socials[key]} className={`s-${key}`} target="_blank" rel="noreferrer" aria-label={key}><Icon /></a>
          </li>
        ))}
      </ul>
    </div>
  )
}
