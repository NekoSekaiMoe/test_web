import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { bands } from '~/data/site'
import { useSiteStore } from '~/stores/site'

let registered = false

interface CharacterChangeDetail {
  bandIndex?: number
  includeMain?: boolean
  memberIndex?: number
}

function registerGsap() {
  if (registered || !import.meta.client) return
  gsap.registerPlugin(ScrollTrigger)
  registered = true
}

function playMap(map: Map<string, gsap.core.Timeline>, keys: string[]) {
  keys.forEach((key) => map.get(key)?.restart(true))
}

function pauseMap(map: Map<string, gsap.core.Timeline>, keys: string[]) {
  keys.forEach((key) => map.get(key)?.pause(0))
}

export function useIndexAnimations() {
  let hasCharacterTriggered = false
  let delayedHeroPinId: number | null = null

  const timelines = {
    diamond: new Map<string, gsap.core.Timeline>(),
    slash: new Map<string, gsap.core.Timeline>(),
    twinkle: new Map<string, gsap.core.Timeline>(),
    characterMain: [] as gsap.core.Timeline[],
    characterVisual: [] as gsap.core.Timeline[][],
    characterName: [] as gsap.core.Timeline[][],
    shareRotate: null as gsap.core.Timeline | null,
  }
  const cleanupCallbacks: Array<() => void> = []

  function createWrapperFade() {
    const wrapper = document.querySelector<HTMLElement>('.l-wrapper')
    if (!wrapper) return

    gsap.to(wrapper, { opacity: 1, duration: 0.3, ease: 'power1.out' })
  }

  function createHeroPin(attempt = 0) {
    const hero = document.querySelector<HTMLElement>('.p-index__hero')
    const opening = document.querySelector<HTMLElement>('.p-index__opening')

    if (!hero || !opening) {
      if (attempt < 10) {
        delayedHeroPinId = window.setTimeout(() => createHeroPin(attempt + 1), 100)
      }
      return
    }

    requestAnimationFrame(() => {
      ScrollTrigger.create({
        trigger: hero,
        pin: true,
        pinSpacing: false,
        start: () => hero.offsetHeight < window.innerHeight ? 'top top' : 'bottom bottom',
        endTrigger: '.p-index__opening',
        end: 'top top',
        invalidateOnRefresh: true,
      })
      ScrollTrigger.refresh()
    })
  }

  function createDiamondTimeline() {
    document.querySelectorAll<HTMLElement>('.c-deco__diamond .c-deco__diamond-body').forEach((el) => {
      const id = el.dataset.id
      if (!id) return

      const tl = gsap.timeline({
        repeat: -1,
        delay: Number(el.dataset.delay) || 0,
        repeatDelay: Number(el.dataset.repeatDelay) || 0,
        paused: true,
      })

      tl.from(el, { opacity: 0, scale: 0.5, duration: 0.6, ease: 'power1.out' }, 'step1')
      tl.to(el, { rotate: 180, duration: 0.6, ease: 'power1.out', delay: 0.6 }, 'step2')
      tl.to(el, { opacity: 0, scale: 0.5, duration: 0.6, delay: 0.6, ease: 'power1.out' }, 'step3')
      timelines.diamond.set(id, tl)
    })
  }

  function createSlashTimeline() {
    document.querySelectorAll<HTMLElement>('.c-deco__slash').forEach((el) => {
      const id = el.dataset.id
      if (!id) return

      const tl = gsap.timeline({
        repeat: -1,
        delay: Number(el.dataset.delay) || 0,
        repeatDelay: Number(el.dataset.repeatDelay) || 0,
        paused: true,
      })

      tl.from(el.querySelectorAll('.c-deco__slash-line'), {
        clipPath: 'inset(0% 0% 0% 100%)',
        duration: 1,
        stagger: 0.2,
        ease: 'power1.out',
      }, 'step1')
      tl.to(el.querySelectorAll('.c-deco__slash-line'), {
        clipPath: 'inset(0% 100% 0% 0%)',
        duration: 1,
        stagger: 0.2,
        ease: 'power1.out',
      }, 'step2')
      timelines.slash.set(id, tl)
    })
  }

  function createTwinkleTimeline() {
    document.querySelectorAll<HTMLElement>('.c-deco__circle .c-deco__circle-body, .c-deco__star .c-deco__star-body').forEach((el) => {
      const id = el.dataset.id
      if (!id) return

      const tl = gsap.timeline({
        repeat: -1,
        delay: Number(el.dataset.delay) || 0,
        repeatDelay: Number(el.dataset.repeatDelay) || 0,
        paused: true,
      })

      tl.from(el, { opacity: 0, scale: 0.95, duration: 0.6, ease: 'power1.out' }, 'step1')
      tl.to(el, { opacity: 0, scale: 0.95, duration: 0.6, ease: 'power1.out' }, 'step2')
      timelines.twinkle.set(id, tl)
    })
  }

  function createOpeningTimeline() {
    const opening = document.querySelector<HTMLElement>('.p-index__opening')
    if (!opening) return

    const inner = opening.querySelector<HTMLElement>('.p-index__opening-inner')
    const top = opening.querySelector<HTMLElement>('.text--top')
    const bottom = opening.querySelector<HTMLElement>('.text--bottom')
    const image = opening.querySelector<HTMLElement>('.p-index__opening-image')
    const imageEl = opening.querySelector<HTMLElement>('.p-index__opening-image img')
    const topPaths = opening.querySelectorAll<SVGElement>('.text--top path, .text--top text')
    const bottomPaths = opening.querySelectorAll<SVGElement>('.text--bottom .text path, .text--bottom .text text')
    const starPaths = opening.querySelectorAll<SVGElement>('.text--bottom .star path')
    const intro = document.querySelector<HTMLElement>('.p-index__introduction')

    if (!inner || !top || !bottom || !image || !imageEl || !intro) return

    ScrollTrigger.create({
      trigger: inner,
      start: 'top 90%',
      endTrigger: intro,
      end: 'bottom top',
      onEnter: () => {
        playMap(timelines.slash, ['os'])
        playMap(timelines.diamond, ['od1', 'od2', 'od3'])
        playMap(timelines.twinkle, ['oc1', 'oc2', 'oc3', 'oc4', 'os1', 'os2', 'os3', 'os4'])
      },
      onLeave: () => {
        pauseMap(timelines.slash, ['os'])
        pauseMap(timelines.diamond, ['od1', 'od2', 'od3'])
        pauseMap(timelines.twinkle, ['oc1', 'oc2', 'oc3', 'oc4', 'os1', 'os2', 'os3', 'os4'])
      },
      onEnterBack: () => {
        playMap(timelines.slash, ['os'])
        playMap(timelines.diamond, ['od1', 'od2', 'od3'])
        playMap(timelines.twinkle, ['oc1', 'oc2', 'oc3', 'oc4', 'os1', 'os2', 'os3', 'os4'])
      },
      onLeaveBack: () => {
        pauseMap(timelines.slash, ['os'])
        pauseMap(timelines.diamond, ['od1', 'od2', 'od3'])
        pauseMap(timelines.twinkle, ['oc1', 'oc2', 'oc3', 'oc4', 'os1', 'os2', 'os3', 'os4'])
      },
    })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: opening,
        pin: true,
        pinSpacing: false,
        start: 'center center',
        endTrigger: intro,
        end: 'top bottom',
        scrub: true,
        invalidateOnRefresh: true,
      },
    })

    const textStep = window.innerWidth > 1024 ? 0.2 : 0.4

    tl.to(topPaths, { strokeDashoffset: 0, duration: 0.3, stagger: 0.2 }, 'step1')
    tl.to(bottomPaths, { strokeDashoffset: 0, duration: 0.3, stagger: textStep }, 'step1')
    tl.fromTo(topPaths, { fill: 'transparent' }, { fill: '#F4F4F4', duration: 0.3, stagger: 0.2 }, 'step2')
    tl.fromTo(bottomPaths, { fill: 'transparent' }, { fill: '#F4F4F4', duration: 0.3, stagger: textStep }, 'step2')
    tl.to(image, { clipPath: 'inset(0%)', duration: 4 }, 'step3')
    tl.to(imageEl, { scale: 1, rotate: 0, duration: 4 }, 'step3')
    tl.to(top, { yPercent: () => (window.innerWidth > 1024 ? -112 : -361), duration: 2 }, 'step3')
    tl.to(bottom, { yPercent: () => (window.innerWidth > 1024 ? 123 : 281), duration: 2 }, 'step3')
    tl.to(top, { xPercent: () => (window.innerWidth > 1024 ? -41 : -11), duration: 2, delay: 2 }, 'step3')
    tl.to(bottom, { xPercent: () => (window.innerWidth > 1024 ? 42.2 : 18), duration: 2, delay: 2 }, 'step3')
    tl.to(starPaths, { opacity: 1, duration: 2, delay: 2, stagger: 0.2 }, 'step3')
  }

  function createIntroPin() {
    const intro = document.querySelector<HTMLElement>('.p-index__introduction')
    if (!intro) return

    const gray = document.querySelector<HTMLElement>('.p-index__bg--gray')
    const layer = document.querySelector<HTMLElement>('.p-index__bg--grad-purple .p-index__bg-layer')
    const introInner = document.querySelector<HTMLElement>('.p-index__introduction .p-index__introduction-content-inner')
    const logo = document.querySelector<HTMLElement>('.p-index__logo .p-index__logo-image')

    if (!gray || !layer || !introInner || !logo) return

    ScrollTrigger.create({
      trigger: introInner,
      start: 'top bottom',
      endTrigger: logo,
      end: 'center center',
      onEnter: () => {
        playMap(timelines.slash, ['is'])
        playMap(timelines.diamond, ['id1', 'id2', 'id3'])
        playMap(timelines.twinkle, ['ic1', 'ic2', 'is1', 'is2'])
      },
      onLeave: () => {
        pauseMap(timelines.slash, ['is'])
        pauseMap(timelines.diamond, ['id1', 'id2', 'id3'])
        pauseMap(timelines.twinkle, ['ic1', 'ic2', 'is1', 'is2'])
      },
      onEnterBack: () => {
        playMap(timelines.slash, ['is'])
        playMap(timelines.diamond, ['id1', 'id2', 'id3'])
        playMap(timelines.twinkle, ['ic1', 'ic2', 'is1', 'is2'])
      },
      onLeaveBack: () => {
        pauseMap(timelines.slash, ['is'])
        pauseMap(timelines.diamond, ['id1', 'id2', 'id3'])
        pauseMap(timelines.twinkle, ['ic1', 'ic2', 'is1', 'is2'])
      },
    })

    ScrollTrigger.create({
      trigger: intro,
      pin: layer,
      pinSpacing: false,
      start: 'center center',
      endTrigger: logo,
      end: 'center center',
      scrub: true,
      invalidateOnRefresh: true,
    })

    gsap.timeline({
      scrollTrigger: {
        trigger: intro,
        pin: true,
        pinSpacing: false,
        start: 'center center',
        endTrigger: logo,
        end: 'center center',
        scrub: true,
        invalidateOnRefresh: true,
      },
    })
      .to({}, { duration: 0.35 })
      .to(gray, { opacity: 1, duration: 0.5 }, 'step1')
  }

  function createLogoPin() {
    const logo = document.querySelector<HTMLElement>('.p-index__logo')
    const bandHeading = document.querySelector<HTMLElement>('.p-index__band h2')
    if (!logo || !bandHeading) return

    const logoImage = logo.querySelector<HTMLElement>('.p-index__logo-image')
    const logoBg = logo.querySelector<HTMLElement>('.p-index__logo-bg')
    if (!logoImage || !logoBg) return

    ScrollTrigger.create({
      trigger: logo,
      start: 'center center',
      endTrigger: bandHeading,
      end: 'top top',
      onEnter: () => {
        playMap(timelines.twinkle, ['lc1', 'lc2'])
        playMap(timelines.diamond, ['ld1', 'ld2', 'ld3'])
      },
      onLeave: () => {
        pauseMap(timelines.twinkle, ['lc1', 'lc2'])
        pauseMap(timelines.diamond, ['ld1', 'ld2', 'ld3'])
      },
      onEnterBack: () => {
        playMap(timelines.twinkle, ['lc1', 'lc2'])
        playMap(timelines.diamond, ['ld1', 'ld2', 'ld3'])
      },
      onLeaveBack: () => {
        pauseMap(timelines.twinkle, ['lc1', 'lc2'])
        pauseMap(timelines.diamond, ['ld1', 'ld2', 'ld3'])
      },
    })

    gsap.timeline({
      scrollTrigger: {
        trigger: logo,
        pin: true,
        pinSpacing: false,
        start: 'center center',
        endTrigger: bandHeading,
        end: () => {
          const width = window.innerWidth
          return `top-=${width <= 1024 ? (511 / 768) * width : width <= 1440 ? (359 / 1440) * width : width >= 1920 ? (359 / 1920) * width : 359} center`
        },
        scrub: true,
      },
    })
      .to(logoImage, { opacity: 1, scale: 1, duration: 1 }, 'step1')
      .to(logoBg, { opacity: 1, duration: 1 }, 'step1')
  }

  function createBandPin() {
    const band = document.querySelector<HTMLElement>('.p-index__band')
    const character = document.querySelector<HTMLElement>('.p-index__character')
    if (!band || !character) return

    const mygo = band.querySelector<HTMLElement>('.p-index__band-detail--mygo')
    const ikka = band.querySelector<HTMLElement>('.p-index__band-detail--ikkadumbrock')
    if (!mygo || !ikka) return

    ScrollTrigger.create({
      trigger: band,
      start: 'top bottom',
      endTrigger: character,
      end: 'bottom top',
      onEnter: () => timelines.slash.get('bs')?.restart(true),
      onLeave: () => timelines.slash.get('bs')?.pause(0),
      onEnterBack: () => timelines.slash.get('bs')?.restart(true),
      onLeaveBack: () => timelines.slash.get('bs')?.pause(0),
    })

    ScrollTrigger.create({
      trigger: mygo,
      pin: document.querySelector('.p-index__band-bg'),
      pinSpacing: false,
      start: 'center center+=-5%',
      endTrigger: ikka,
      end: 'center center+=5%',
      scrub: true,
      invalidateOnRefresh: true,
    })

    const selectors = [
      '.p-index__band-detail--mygo',
      '.p-index__band-detail--avemujica',
      '.p-index__band-detail--mewtype',
      '.p-index__band-detail--millsage',
      '.p-index__band-detail--ikkadumbrock',
    ]
    const scales = [0.9, 0.925, 0.95, 0.975, 1]

    selectors.forEach((selector, index) => {
      const el = document.querySelector<HTMLElement>(selector)
      if (!el) return

      gsap.timeline({
        scrollTrigger: {
          trigger: el,
          pin: true,
          pinSpacing: false,
          start: `center center+=${2.5 * (index - 2)}%`,
          endTrigger: '.p-index__band-detail--ikkadumbrock',
          end: 'center center+=5%',
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      }).to(el, { scale: scales[index] })
    })
  }

  function createBgNavyTimeline() {
    const bg = document.querySelector<HTMLElement>('.p-index__bg--grunge-navy')
    const layer = bg?.querySelector<HTMLElement>('.p-index__bg-layer')
    if (!bg || !layer) return

    ScrollTrigger.create({
      trigger: layer,
      start: 'top bottom',
      end: 'bottom top',
      onEnter: () => {
        if (window.innerWidth > 1024) {
          playMap(timelines.slash, ['ns'])
          playMap(timelines.twinkle, ['nc2', 'nc3', 'nc4', 'ns1', 'ns2'])
          playMap(timelines.diamond, ['nd3', 'nd4'])
        }
        playMap(timelines.twinkle, ['nc1'])
        playMap(timelines.diamond, ['nd1', 'nd2'])
      },
      onLeave: () => {
        if (window.innerWidth > 1024) {
          pauseMap(timelines.slash, ['ns'])
          pauseMap(timelines.twinkle, ['nc2', 'nc3', 'nc4', 'ns1', 'ns2'])
          pauseMap(timelines.diamond, ['nd3', 'nd4'])
        }
        pauseMap(timelines.twinkle, ['nc1'])
        pauseMap(timelines.diamond, ['nd1', 'nd2'])
      },
      onEnterBack: () => {
        if (window.innerWidth > 1024) {
          playMap(timelines.slash, ['ns'])
          playMap(timelines.twinkle, ['nc2', 'nc3', 'nc4', 'ns1', 'ns2'])
          playMap(timelines.diamond, ['nd3', 'nd4'])
        }
        playMap(timelines.twinkle, ['nc1'])
        playMap(timelines.diamond, ['nd1', 'nd2'])
      },
      onLeaveBack: () => {
        if (window.innerWidth > 1024) {
          pauseMap(timelines.slash, ['ns'])
          pauseMap(timelines.twinkle, ['nc2', 'nc3', 'nc4', 'ns1', 'ns2'])
          pauseMap(timelines.diamond, ['nd3', 'nd4'])
        }
        pauseMap(timelines.twinkle, ['nc1'])
        pauseMap(timelines.diamond, ['nd1', 'nd2'])
      },
    })
  }

  function createInfoTimeline() {
    const movie = document.querySelector<HTMLElement>('.p-index__movie')
    const layer = document.querySelector<HTMLElement>('.p-index__bg--grunge-navy .p-index__bg-layer')
    if (!movie || !layer) return

    ScrollTrigger.create({
      trigger: movie,
      start: 'bottom bottom',
      endTrigger: layer,
      end: 'bottom top',
      onEnter: () => {
        playMap(timelines.slash, ['is1', 'is2'])
        playMap(timelines.diamond, ['id1', 'id2'])
        playMap(timelines.twinkle, ['ic1'])
      },
      onLeave: () => {
        pauseMap(timelines.slash, ['is1', 'is2'])
        pauseMap(timelines.diamond, ['id1', 'id2'])
        pauseMap(timelines.twinkle, ['ic1'])
      },
      onEnterBack: () => {
        playMap(timelines.slash, ['is1', 'is2'])
        playMap(timelines.diamond, ['id1', 'id2'])
        playMap(timelines.twinkle, ['ic1'])
      },
      onLeaveBack: () => {
        pauseMap(timelines.slash, ['is1', 'is2'])
        pauseMap(timelines.diamond, ['id1', 'id2'])
        pauseMap(timelines.twinkle, ['ic1'])
      },
    })
  }

  function createShareTimeline() {
    const share = document.querySelector<HTMLElement>('.p-index__share')
    if (!share) return

    const circleText = share.querySelector<HTMLElement>('.circle-text')
    const catchEl = share.querySelector<HTMLElement>('.p-index__share-catch')
    const small = catchEl?.querySelector<HTMLElement>('.deco--small')
    const large = catchEl?.querySelector<HTMLElement>('.deco--large')
    if (!circleText || !catchEl) return

    timelines.shareRotate = gsap.timeline({ repeat: -1, paused: true })
    timelines.shareRotate.to(circleText, { rotate: 360, duration: 30, ease: 'none' }, 'step1')

    ScrollTrigger.create({
      trigger: share,
      start: 'top 80%',
      end: 'bottom top',
      onEnter: () => {
        timelines.shareRotate?.play()
        playMap(timelines.diamond, ['sd1', 'sd2', 'sd3'])
      },
      onLeave: () => {
        timelines.shareRotate?.pause(0)
        pauseMap(timelines.diamond, ['sd1', 'sd2', 'sd3'])
      },
      onEnterBack: () => {
        timelines.shareRotate?.play()
        playMap(timelines.diamond, ['sd1', 'sd2', 'sd3'])
      },
      onLeaveBack: () => {
        timelines.shareRotate?.pause(0)
        pauseMap(timelines.diamond, ['sd1', 'sd2', 'sd3'])
      },
    })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: share,
        start: 'top 80%',
      },
    })

    tl.from(catchEl, { clipPath: 'inset(0% 100% 0% 0%)', duration: 0.6, ease: 'power1.out' }, 'step1')

    if (small) {
      tl.from(small, { opacity: 0, x: '-4rem', rotate: -45, duration: 0.6, ease: 'power3.out' }, 'step2')
    }

    if (large) {
      tl.from(large, { opacity: 0, x: '-4rem', rotate: -45, duration: 0.6, ease: 'power3.out' }, 'step3')
    }
  }

  function currentActiveCharacter() {
    const site = useSiteStore()
    const bandIndex = site.activeBandIndex
    const band = bands[bandIndex] ?? bands[0]
    const memberIndex = band ? site.bandCharacterIndex(band.key) : 0

    return { bandIndex, memberIndex }
  }

  function createMainTimeline() {
    return gsap.timeline({ paused: true })
  }

  function createVisualTimeline(slide: HTMLElement) {
    const tl = gsap.timeline({ paused: true })
    const containers = slide.querySelectorAll<HTMLElement>('.p-index__character-visual-container')

    if (containers.length > 0) {
      tl.from(containers, {
        opacity: 0,
        rotate: 8,
        scale: 1.2,
        duration: 0.6,
        ease: 'power1.out',
      })
    }

    return tl
  }

  function createNameTimeline(slide: HTMLElement) {
    const tl = gsap.timeline({ paused: true })
    const elements = slide.querySelectorAll<HTMLElement>('.p-index__character-name-container > *')

    if (elements.length > 0) {
      tl.from(elements, {
        clipPath: 'inset(0% 100% 0% 0%)',
        duration: 0.6,
        stagger: 0.2,
        ease: 'power1.out',
      })
    }

    return tl
  }

  function playTimeline(tl: gsap.core.Timeline | undefined) {
    tl?.pause(0).play()
  }

  function playCharacterTimelines(bandIndex: number, memberIndex: number, includeMain = true) {
    if (includeMain) {
      playTimeline(timelines.characterMain[bandIndex])
    }
    playTimeline(timelines.characterVisual[bandIndex]?.[memberIndex])
    playTimeline(timelines.characterName[bandIndex]?.[memberIndex])
  }

  function playActiveCharacterTimelines(includeMain = true) {
    const { bandIndex, memberIndex } = currentActiveCharacter()
    playCharacterTimelines(bandIndex, memberIndex, includeMain)
  }

  function readCharacterChange(event: Event): CharacterChangeDetail {
    return event instanceof CustomEvent && typeof event.detail === 'object' && event.detail !== null
      ? event.detail as CharacterChangeDetail
      : {}
  }

  function createCharacterTimeline() {
    const slider = document.querySelector<HTMLElement>('.p-index__character-slider')
    if (!slider) return

    const mainSlides = Array.from(document.querySelectorAll<HTMLElement>('.p-index__character-slider > .swiper > .swiper-wrapper > .swiper-slide'))
    if (mainSlides.length === 0) return

    timelines.characterMain = mainSlides.map(() => createMainTimeline())
    timelines.characterVisual = mainSlides.map((slide) => {
      const visualSlides = Array.from(slide.querySelectorAll<HTMLElement>('.p-index__character-visual .swiper-visual > .swiper-wrapper > .swiper-slide'))
      return visualSlides.map((visualSlide) => createVisualTimeline(visualSlide))
    })
    timelines.characterName = mainSlides.map((slide) => {
      const nameSlides = Array.from(slide.querySelectorAll<HTMLElement>('.p-index__character-name .swiper-name > .swiper-wrapper > .swiper-slide'))
      return nameSlides.map((nameSlide) => createNameTimeline(nameSlide))
    })

    ScrollTrigger.create({
      trigger: slider,
      start: 'top center',
      once: true,
      onEnter: () => {
        hasCharacterTriggered = true
        playActiveCharacterTimelines()
      },
    })

    const onCharacterChange = (event: Event) => {
      if (!hasCharacterTriggered) return

      const detail = readCharacterChange(event)
      const active = currentActiveCharacter()
      const bandIndex = Number.isInteger(detail.bandIndex) ? detail.bandIndex! : active.bandIndex
      const memberIndex = Number.isInteger(detail.memberIndex) ? detail.memberIndex! : active.memberIndex
      requestAnimationFrame(() => playCharacterTimelines(bandIndex, memberIndex, detail.includeMain !== false))
    }

    window.addEventListener('bdon:character-change', onCharacterChange)
    cleanupCallbacks.push(() => window.removeEventListener('bdon:character-change', onCharacterChange))
  }

  function init() {
    if (!import.meta.client) return
    registerGsap()
    createWrapperFade()
    createHeroPin()
    createDiamondTimeline()
    createSlashTimeline()
    createTwinkleTimeline()
    createOpeningTimeline()
    createIntroPin()
    createLogoPin()
    createBandPin()
    createBgNavyTimeline()
    createInfoTimeline()
    createShareTimeline()
    createCharacterTimeline()
    ScrollTrigger.refresh()
  }

  function destroy() {
    if (delayedHeroPinId !== null) {
      window.clearTimeout(delayedHeroPinId)
      delayedHeroPinId = null
    }
    cleanupCallbacks.splice(0).forEach((cleanup) => cleanup())
    timelines.shareRotate?.kill()
    timelines.diamond.forEach((tl) => tl.kill())
    timelines.slash.forEach((tl) => tl.kill())
    timelines.twinkle.forEach((tl) => tl.kill())
    timelines.characterMain.forEach((tl) => tl.kill())
    timelines.characterVisual.flat().forEach((tl) => tl.kill())
    timelines.characterName.flat().forEach((tl) => tl.kill())
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    gsap.globalTimeline.clear()
    document.querySelector<HTMLElement>('.l-wrapper')?.style.removeProperty('opacity')
  }

  return {
    destroy,
    init,
  }
}
