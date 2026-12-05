import { useCallback, useEffect, useState } from 'react'

const normalizePath = (pathname) => pathname.replace(/\/+$/, '') || '/'

/**
 * Lightweight SPA router supporting `/`, `/login`, `/register` and browser history
 */
export function useRouter() {
  const [currentPath, setCurrentPath] = useState(() =>
    normalizePath(window.location.pathname)
  )

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = useCallback((path) => {
    const target = normalizePath(path)
    if (window.location.pathname !== target) {
      window.history.pushState({}, '', target)
    }
    setCurrentPath(target)
    window.scrollTo(0, 0)
  }, [])

  return { currentPath, navigate }
}
