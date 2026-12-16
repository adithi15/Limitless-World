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
    }
    if (hash) setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' }), 80)
  }

  return <RouterCtx.Provider value={{ path, navigate }}>{children}</RouterCtx.Provider>
}

export const useRouter = () => useContext(RouterCtx)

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
