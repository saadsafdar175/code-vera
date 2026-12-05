import { useEffect, useRef, useState } from 'react'
import { trackEvent } from '../config/firebase'

/**
 * Track currently visible section and log unique `section_view` analytics events
 */
export function useActiveSection(initialSection = 'home') {
  const [activeSection, setActiveSection] = useState(initialSection)
  const viewedSectionsRef = useRef(new Set())

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]')
    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.id
            setActiveSection((prev) => (prev === sectionId ? prev : sectionId))
            if (!viewedSectionsRef.current.has(sectionId)) {
              viewedSectionsRef.current.add(sectionId)
              trackEvent('section_view', { section: sectionId })
            }
          }
        })
      },
      { rootMargin: '-25% 0px -60% 0px' }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return [activeSection, setActiveSection]
}
