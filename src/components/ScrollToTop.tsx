import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ScrollTrigger } from '../lib/gsap'

export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    // Enable smooth scroll behavior to achieve the desired transition
    document.documentElement.style.scrollBehavior = 'smooth'

    // Smooth scroll to top
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })

    // Kill all active triggers immediately
    ScrollTrigger.getAll().forEach(t => t.kill())

    // Wait for the smooth scroll to finish, then refresh GSAP
    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 600)

    return () => clearTimeout(timer)
  }, [pathname])

  return null
}
