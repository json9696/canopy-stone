import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap, ScrollTrigger } from '../lib/gsap'

export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    // 'Our Work' page (pathname === '/work') uses instant scroll to avoid pin bugs.
    // All other pages glide to the top with a GSAP tween so ScrollTrigger stays in sync.
    const isWorkPage = pathname === '/work'

    let tween: gsap.core.Tween | undefined

    if (isWorkPage) {
      window.scrollTo(0, 0)
    } else {
      // Kill any in-flight scroll tween from a fast navigation before starting a new one
      gsap.killTweensOf(window)
      tween = gsap.to(window, {
        scrollTo: 0,
        duration: 0.9,
        ease: 'power3.inOut',
        onComplete: () => ScrollTrigger.refresh(),
      })
    }

    // Refresh triggers on route change after DOM has settled
    const timer = setTimeout(
      () => {
        ScrollTrigger.refresh()
      },
      isWorkPage ? 50 : 600
    )

    return () => {
      tween?.kill()
      clearTimeout(timer)
    }
  }, [pathname])

  return null
}
