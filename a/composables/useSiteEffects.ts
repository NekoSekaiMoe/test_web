import { storeToRefs } from 'pinia'
import { localeOptions, messages } from '~/data/site'
import { useSiteStore } from '~/stores/site'

interface SiteEffectsOptions {
  enableIndexAnimations?: boolean
  loadYoutubeApi?: boolean
}

export function useSiteEffects(options: SiteEffectsOptions = {}) {
  const route = useRoute()
  const site = useSiteStore()
  const { locale, youtubeVideoId } = storeToRefs(site)
  const enableIndexAnimations = options.enableIndexAnimations ?? true
  let indexAnimations: ReturnType<typeof useIndexAnimations> | null = null
  let headerAnimations: ReturnType<typeof useHeaderAnimations> | null = null
  let cleanupDomListeners: (() => void) | null = null

  const t = (path: string) => site.t(path)

  site.initFromClient(typeof route.query.lang === 'string' ? route.query.lang : null)

  useHead(() => ({
    htmlAttrs: {
      lang: site.localeParam,
    },
    title: t('gw.title'),
    meta: [
      { name: 'description', content: t('gw.description') },
      { name: 'keywords', content: String(messages[locale.value].keywords ?? '') },
      { property: 'og:title', content: t('gw.title') },
      { property: 'og:description', content: t('gw.description') },
      { property: 'og:image', content: 'https://s1.biligames.com/fe-static/game-global-bangdreamon/gw/images/common/share.jpg' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: t('gw.title') },
      { name: 'twitter:description', content: t('gw.description') },
    ],
    link: [
      { rel: 'canonical', href: 'https://bdon.biligames.com/' },
      { rel: 'alternate', hreflang: 'zh-Hant', href: 'https://bdon.biligames.com/?lang=zh-tw' },
      { rel: 'alternate', hreflang: 'ko', href: 'https://bdon.biligames.com/?lang=ko-kr' },
      { rel: 'alternate', hreflang: 'en', href: 'https://bdon.biligames.com/?lang=en-us' },
      { rel: 'alternate', hreflang: 'x-default', href: 'https://bdon.biligames.com/' },
    ],
    script: options.loadYoutubeApi === false
      ? []
      : [
          { src: 'https://www.youtube.com/iframe_api', async: true },
        ],
  }))

  const updateQueryLang = (param: string) => {
    if (!import.meta.client) return
    const url = new URL(window.location.href)
    url.searchParams.set('lang', param)
    window.history.replaceState({}, '', url)
  }

  const setLocale = (param: string) => {
    site.setLocaleFromParam(param)
    updateQueryLang(param)
  }

  const scrollOffset = () => {
    const width = window.innerWidth
    return width > 1024 ? 0.05208333 * width : 0.13020833 * width
  }

  const scrollToHash = (hash: string) => {
    if (!import.meta.client) return
    const selector = hash === '#' || hash === '' ? 'html' : hash
    const target = selector === 'html' ? document.documentElement : document.querySelector(selector)

    if (!target) return

    const top = selector === 'html'
      ? 0
      : target.getBoundingClientRect().top + window.pageYOffset - scrollOffset()

    window.scrollTo({
      top,
      behavior: 'smooth',
    })
  }

  const copyCurrentUrl = async () => {
    if (!import.meta.client) return
    const message = {
      'zh-CN': '复制成功',
      'zh-TW': '複製成功',
      'ko-KR': '복제 성공',
      'en-US': 'Copy successful',
    }[locale.value]

    try {
      await navigator.clipboard.writeText(window.location.href)
    } catch {
      const input = document.createElement('input')
      input.value = window.location.href
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
    }

    window.alert(message)
  }

  const shareUrl = computed(() => {
    if (!import.meta.client) return 'https://bdon.biligames.com/'
    return window.location.href
  })

  const xShareUrl = computed(() => {
    const text = encodeURIComponent(`${t('gw.xTxt')}\n${shareUrl.value}\n`)
    const hashtags = encodeURIComponent(t('gw.xTags'))
    return `https://x.com/intent/tweet?text=${text}&hashtags=${hashtags}`
  })

  const facebookShareUrl = computed(() => {
    const url = encodeURIComponent(shareUrl.value)
    const quote = encodeURIComponent(t('gw.xTxt'))
    return `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${quote}`
  })

  const syncBodyScrollLock = () => {
    if (!import.meta.client) return
    document.body.style.overflow = youtubeVideoId.value || site.isMenuOpen ? 'hidden' : ''
  }

  watch(locale, () => {
    if (!import.meta.client) return
    document.documentElement.lang = site.localeParam
  })

  watch(youtubeVideoId, syncBodyScrollLock, { immediate: import.meta.client })
  watch(() => site.isMenuOpen, syncBodyScrollLock, { immediate: import.meta.client })

  onBeforeUnmount(() => {
    if (!import.meta.client) return
    cleanupDomListeners?.()
    cleanupDomListeners = null
    document.body.style.overflow = ''
    headerAnimations?.destroy()
    headerAnimations = null
    indexAnimations?.destroy()
    indexAnimations = null
  })

  onMounted(() => {
    document.documentElement.lang = site.localeParam

    const onScroll = () => site.setScrolled(window.scrollY > 20)
    const onKeydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        site.closeMenu()
        site.closeLang()
        site.closeYoutube()
      }
    }
    const onClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return

      const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]')
      if (anchor) {
        const hash = anchor.getAttribute('href') ?? ''
        event.preventDefault()
        site.closeMenu()
        scrollToHash(hash)
        return
      }

      if (!target.closest('.l-header__lang') && !target.closest('.l-header__lang__pop')) {
        site.closeLang()
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKeydown)
    document.addEventListener('click', onClick)

    if (window.location.hash) {
      window.scrollTo(0, 0)
      window.setTimeout(() => scrollToHash(window.location.hash), 100)
    }

    headerAnimations = useHeaderAnimations()
    indexAnimations = enableIndexAnimations ? useIndexAnimations() : null
    nextTick(() => {
      if (!enableIndexAnimations) {
        document.querySelector<HTMLElement>('.l-wrapper')?.style.setProperty('opacity', '1')
      }
      headerAnimations?.init()
      indexAnimations?.init()
    })

    cleanupDomListeners = () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKeydown)
      document.removeEventListener('click', onClick)
    }
  })

  return {
    copyCurrentUrl,
    facebookShareUrl,
    localeOptions,
    setLocale,
    t,
    xShareUrl,
  }
}
