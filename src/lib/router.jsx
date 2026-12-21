import { createContext, useContext, useEffect, useState } from 'react'

// Chhota sa router (bina extra package ke): "/" = home, "/package/:slug" = package detail
const RouterCtx = createContext({ path: '/', navigate: () => {} })

export function Router({ children }) {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = (to) => {
    const [pathname, hash] = to.split('#')
    if (pathname && pathname !== window.location.pathname) {
      window.history.pushState({}, '', to)
      setPath(pathname)
      if (!hash) window.scrollTo({ top: 0, behavior: 'instant' })
    } else if (!hash) {
      // same page pe "Home" jaise link -> upar le jao aur #section URL se hatao
      if (window.location.hash) window.history.pushState({}, '', pathname || '/')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (window.location.hash !== '#' + hash) {
      window.history.pushState({}, '', to)
    }
    if (hash) scrollToId(hash)
  }

  // Page khulte hi URL mein #section ho to wahan scroll karo
  useEffect(() => {
    const h = window.location.hash.slice(1)
    if (h) scrollToId(h)
  }, [])

  return <RouterCtx.Provider value={{ path, navigate }}>{children}</RouterCtx.Provider>
}

export const useRouter = () => useContext(RouterCtx)

// Section ke render hone tak thoda wait karke scroll (page change animation ke baad)
function scrollToId(id, tries = 25) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
  else if (tries > 0) setTimeout(() => scrollToId(id, tries - 1), 80)
}

// <a> ke onClick mein lagao: onClick={go('/package/goa')}
export function useGo() {
  const { navigate } = useRouter()
  return (to) => (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    navigate(to)
  }
}

export function Link({ to, children, ...rest }) {
  const go = useGo()
  return <a href={to} onClick={go(to)} {...rest}>{children}</a>
}

export const packageUrl = (p) => `/package/${p.slug}`
