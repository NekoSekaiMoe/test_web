import gsap from 'gsap'
import { useSiteStore } from '~/stores/site'

export function useHeaderAnimations() {
  const site = useSiteStore()
  let headerTimeline: gsap.core.Timeline | null = null
  let hamburgerTimeline: gsap.core.Timeline | null = null
  let stopMenuWatch: (() => void) | null = null

  function syncMenuTimeline(open: boolean, immediate = false) {
    const timelines = [headerTimeline, hamburgerTimeline]

    timelines.forEach((timeline) => {
      if (!timeline) return

      if (immediate) {
        timeline.progress(open ? 1 : 0).pause()
        return
      }

      if (open) {
        timeline.play()
      } else {
        timeline.reverse()
      }
    })
  }

  function init() {
    if (!import.meta.client) return

    const header = document.querySelector<HTMLElement>('.l-header')
    const nav = header?.querySelector<HTMLElement>('.l-header__nav')
    const hamburger = header?.querySelector<HTMLElement>('.l-header__hamburger')

    if (!header || !nav || !hamburger) return

    const shapePaths = hamburger.querySelectorAll<SVGPathElement>('.l-header__hamburger-shape path')
    const topShape = hamburger.querySelector<SVGPathElement>('.l-header__hamburger-shape .top')
    const bottomShape = hamburger.querySelector<SVGPathElement>('.l-header__hamburger-shape .bottom')
    const menuLabel = hamburger.querySelector<HTMLElement>('.l-header__hamburger-menu')
    const closeLabel = hamburger.querySelector<HTMLElement>('.l-header__hamburger-close')

    headerTimeline = gsap.timeline({ paused: true })
      .to(nav, {
        x: '0%',
        duration: 0.5,
        ease: 'power1.out',
      })

    hamburgerTimeline = gsap.timeline({ paused: true })

    if (shapePaths.length > 0) {
      hamburgerTimeline.to(shapePaths, {
        fill: '#fff',
        duration: 0.2,
        ease: 'power1.out',
      }, 'step1')
    }

    if (bottomShape) {
      hamburgerTimeline.to(bottomShape, {
        y: '-48%',
        duration: 0.2,
        ease: 'power1.out',
      }, 'step1')
    }

    if (topShape) {
      hamburgerTimeline.to(topShape, {
        rotate: -10.58,
        duration: 0.2,
        delay: 0.2,
        ease: 'power1.out',
      }, 'step1')
    }

    if (bottomShape) {
      hamburgerTimeline.to(bottomShape, {
        rotate: 4.42,
        duration: 0.2,
        delay: 0.2,
        ease: 'power1.out',
      }, 'step1')
    }

    if (menuLabel) {
      hamburgerTimeline.to(menuLabel, {
        clipPath: 'inset(0% 100% 0% 0%)',
        duration: 0.2,
        delay: 0.2,
        ease: 'power1.out',
      }, 'step1')
    }

    if (closeLabel) {
      hamburgerTimeline.to(closeLabel, {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 0.2,
        delay: 0.2,
        ease: 'power1.out',
      }, 'step1')
    }

    syncMenuTimeline(site.isMenuOpen, true)
    stopMenuWatch = watch(() => site.isMenuOpen, (open) => syncMenuTimeline(open), { flush: 'post' })
  }

  function destroy() {
    stopMenuWatch?.()
    stopMenuWatch = null
    headerTimeline?.kill()
    hamburgerTimeline?.kill()
    headerTimeline = null
    hamburgerTimeline = null
  }

  return {
    destroy,
    init,
  }
}
