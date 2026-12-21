import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { gsap, ScrollTrigger } from '../lib/gsap'

export default function ScrollToTop() {
  const location = useLocation()
  const navType = useNavigationType()
  const isFirstRender = useRef(true)

  useEffect(() => {
    // Disable browser default scroll restoration so we control it smoothly
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual'
    }

    const isWorkPage = location.pathname === '/work'
    const isContactPage = location.pathname === '/contact'
    const savedScrollKey = `scroll_${location.pathname}`
    const savedPos = sessionStorage.getItem(savedScrollKey)

    if (isFirstRender.current) {
      isFirstRender.current = false
      // On initial load / reload: Contact page always lands at top, others restore position
      if (isContactPage) {
        window.scrollTo(0, 0)
      } else if (savedPos && Number(savedPos) > 10) {
        const targetY = Number(savedPos)
        window.scrollTo(0, 0)
        gsap.to(window, {
          scrollTo: targetY,
          duration: 1.0,
          ease: 'power3.inOut',
          onComplete: () => ScrollTrigger.refresh(),
        })
      }
      return
    }

    // Subsequent navigations via React Router links
    let tween: gsap.core.Tween | undefined

    if (navType === 'POP') {
      // Browser back/forward button
      if (isContactPage) {
        window.scrollTo(0, 0)
      } else if (savedPos && Number(savedPos) > 10) {
        window.scrollTo(0, Number(savedPos))
      } else if (isWorkPage) {
        window.scrollTo(0, 0)
      } else {
        gsap.killTweensOf(window)
        tween = gsap.to(window, {
          scrollTo: 0,
          duration: 0.9,
          ease: 'power3.inOut',
          onComplete: () => ScrollTrigger.refresh(),
        })
      }
    } else {
      // Normal link click navigation -> scroll to top
      if (isWorkPage || isContactPage) {
        window.scrollTo(0, 0)
      } else {
        gsap.killTweensOf(window)
        tween = gsap.to(window, {
          scrollTo: 0,
          duration: 0.9,
          ease: 'power3.inOut',
          onComplete: () => ScrollTrigger.refresh(),
        })
      }
    }

    const timer = setTimeout(
      () => {
        ScrollTrigger.refresh()
      },
      isWorkPage || isContactPage ? 50 : 600
    )

    return () => {
      tween?.kill()
      clearTimeout(timer)
    }
  }, [location.pathname, navType])

  // Save scroll position continuously during scroll
  useEffect(() => {
    const handleScroll = () => {
      sessionStorage.setItem(`scroll_${location.pathname}`, String(window.scrollY))
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [location.pathname])

  return null
}
