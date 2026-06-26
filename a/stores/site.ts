import { defineStore } from 'pinia'
import { bands, defaultLocale, localeOptions, messages, socialLinksByLocale, youtubeIds } from '~/data/site'
import type { BandKey, LocaleCode, TranslationTree } from '~/types/site'

interface SiteState {
  locale: LocaleCode
  isMenuOpen: boolean
  isLangOpen: boolean
  isScrolled: boolean
  activeBandIndex: number
  activeCharacterByBand: Record<BandKey, number>
  youtubeVideoId: string | null
}

const langAliases: Record<string, LocaleCode> = {
  en: 'en-US',
  'en-us': 'en-US',
  'en-US': 'en-US',
  ko: 'ko-KR',
  'ko-kr': 'ko-KR',
  'ko-KR': 'ko-KR',
  zh: 'zh-CN',
  cn: 'zh-CN',
  'zh-cn': 'zh-CN',
  'zh-CN': 'zh-CN',
  tw: 'zh-TW',
  'zh-tw': 'zh-TW',
  'zh-TW': 'zh-TW',
}

function resolveLocale(input?: string | null): LocaleCode | null {
  if (!input) return null
  const normalized = input.trim()
  return langAliases[normalized] ?? langAliases[normalized.toLowerCase()] ?? null
}

function readPath(tree: TranslationTree, path: string): string {
  const value = path.split('.').reduce<string | TranslationTree | undefined>((current, segment) => {
    if (!current || typeof current === 'string') return undefined
    return current[segment]
  }, tree)

  return typeof value === 'string' ? value : path
}

function clampIndex(index: number, length: number): number {
  if (length <= 0) return 0
  return ((index % length) + length) % length
}

export const useSiteStore = defineStore('site', {
  state: (): SiteState => ({
    locale: defaultLocale,
    isMenuOpen: false,
    isLangOpen: false,
    isScrolled: false,
    activeBandIndex: 0,
    activeCharacterByBand: {
      mygo: 0,
      avemujica: 0,
      mewtype: 0,
      millsage: 0,
      ikkadumbrock: 0,
    },
    youtubeVideoId: null,
  }),
  getters: {
    localeParam: (state) => localeOptions.find((item) => item.code === state.locale)?.param ?? 'en-us',
    activeBand: (state) => bands[state.activeBandIndex] ?? bands[0],
    socialLinks: (state) => socialLinksByLocale[state.locale],
    currentYoutubeId: (state) => youtubeIds[state.locale],
    t: (state) => (path: string) => readPath(messages[state.locale], path),
    bandCharacterIndex: (state) => (key: BandKey) => state.activeCharacterByBand[key] ?? 0,
  },
  actions: {
    initFromClient(queryLang?: string | null) {
      const saved = import.meta.client ? window.localStorage.getItem('lang') : null
      const browser = import.meta.client ? window.navigator.language : null
      this.setLocale(resolveLocale(queryLang) ?? resolveLocale(saved) ?? resolveLocale(browser) ?? defaultLocale, false)
    },
    setLocale(locale: LocaleCode, persist = true) {
      this.locale = locale
      this.isLangOpen = false
      if (import.meta.client) {
        document.documentElement.lang = locale
        if (persist) window.localStorage.setItem('lang', locale)
      }
    },
    setLocaleFromParam(param: string) {
      this.setLocale(resolveLocale(param) ?? defaultLocale)
    },
    toggleMenu() {
      this.isMenuOpen = !this.isMenuOpen
    },
    closeMenu() {
      this.isMenuOpen = false
    },
    toggleLang() {
      this.isLangOpen = !this.isLangOpen
    },
    closeLang() {
      this.isLangOpen = false
    },
    setScrolled(value: boolean) {
      this.isScrolled = value
    },
    selectBand(index: number) {
      this.activeBandIndex = clampIndex(index, bands.length)
    },
    selectCharacter(key: BandKey, index: number) {
      const band = bands.find((item) => item.key === key)
      this.activeCharacterByBand[key] = clampIndex(index, band?.members.length ?? 0)
    },
    openYoutube(videoId?: string) {
      this.youtubeVideoId = videoId || this.currentYoutubeId
    },
    closeYoutube() {
      this.youtubeVideoId = null
    },
  },
})
