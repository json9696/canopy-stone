import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { useReducedMotion } from 'motion/react'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

export { gsap, ScrollTrigger, ScrollToPlugin }

export function killAll() {
  ScrollTrigger.getAll().forEach((t) => t.kill())
}

export function usePrefersReducedMotion(): boolean {
  return useReducedMotion() ?? false
}

/** Split a heading element into word spans for staggered animation. */
export function splitWords(el: HTMLElement, wordClass = 'split-word') {
  if (!el) return []
  const text = el.textContent ?? ''
  el.innerHTML = text
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => `<span class="${wordClass}" style="display:inline-block">${w}</span>`)
    .join(' ')
  return Array.from(el.querySelectorAll(`.${wordClass}`))
}
