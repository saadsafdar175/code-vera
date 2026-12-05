import { useEffect, useState } from 'react'

/**
 * Persist and apply site theme mode (`system` | `dark` | `light`)
 */
export function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem('codevera-theme') || 'system')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('codevera-theme', theme)
  }, [theme])

  return [theme, setTheme]
}
