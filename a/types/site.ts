export type LocaleCode = 'en-US' | 'ko-KR' | 'zh-TW' | 'zh-CN'

export type BandKey = 'mygo' | 'avemujica' | 'mewtype' | 'millsage' | 'ikkadumbrock'

export interface LocaleOption {
  code: LocaleCode
  param: string
  label: string
}

export interface SocialLink {
  name: string
  title: string
  url: string
}

export interface CharacterInfo {
  slug: string
  routeSlug: string
  en: string
  role: string
  displayKey: string
  nav: string
  bg: string
  image: string
  cvKey?: string
  offsetClass?: string
}

export interface BandInfo {
  key: BandKey
  i18nKey: 'band1' | 'band2' | 'band3' | 'band4' | 'band5'
  routeSlug: string
  className: string
  logo: string
  whiteLogo: string
  tag: string
  visual: string
  href: string
  descKeys: string[]
  members: CharacterInfo[]
}

export interface NewsItem {
  id: string
  date: string
  title: Record<LocaleCode, string>
}

export interface TranslationTree {
  [key: string]: string | TranslationTree
}
