import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ScrollTrigger } from '../lib/gsap'

export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    // For the Our Work page, jump immediately; for others, use smooth scroll
    const isWorkPage = pathname === '/work'

    document.documentElement.style.scrollBehavior = isWorkPage ? 'auto' : 'smooth'

    window.scrollTo({
      top: 0,
      behavior: isWorkPage ? 'instant' : 'smooth'
    })

    // Kill all active triggers immediately
    ScrollTrigger.getAll().forEach(t => t.kill())

    // Wait for the scroll to finish (or immediately for work page)
    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, isWorkPage ? 50 : 600)

    return () => clearTimeout(timer)
  }, [pathname])

  return null
}
