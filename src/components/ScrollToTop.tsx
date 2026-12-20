import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ScrollTrigger } from '../lib/gsap'

export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    // Disable smooth scroll for the immediate jump to top
    document.documentElement.style.scrollBehavior = 'auto'
    window.scrollTo(0, 0)

    // Kill all active triggers immediately
    ScrollTrigger.getAll().forEach(t => t.kill())

    // Wait a frame then refresh ScrollTrigger to re-calculate positions
    requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
  }, [pathname])

  return null
}
