import { storeToRefs } from 'pinia'
import { bands } from '~/data/site'
import {
  characterBandSlugs,
  characterBands,
  characterMessages,
  localVisualFiles,
  memberDisplayOrder,
  placeholderVisualFile,
  type CharacterBandEntry,
  type CharacterBandSlug,
  type CharacterMemberEntry,
} from '~/data/character'
import type { BandInfo, LocaleCode, TranslationTree } from '~/types/site'
import { useSiteStore } from '~/stores/site'

type ProfileLocaleKey = 'en' | 'kr' | 'tw' | 'cn'

export interface CharacterProfileText {
  en?: string
  kr?: string
  tw?: string
  cn?: string
}

export interface CharacterKvData {
  switches: Record<CharacterBandSlug, boolean>
  profiles: Record<string, CharacterProfileText[]>
  visuals: Record<string, string>
}

interface RemoteKvResponse {
  code: number
  data?: {
    data?: Record<string, string>
  }
}

const defaultSwitches: Record<CharacterBandSlug, boolean> = {
  mygo: true,
  avemujica: true,
  yumemita: true,
  millsage: true,
  'ikka-dumb-rock': true,
}

const profileKeys = ['Affiliation', 'Class', 'Birthday', 'Foods', 'Hobbies'] as const
const localeProfileKeyMap: Record<LocaleCode, ProfileLocaleKey> = {
  'en-US': 'en',
  'ko-KR': 'kr',
  'zh-TW': 'tw',
  'zh-CN': 'cn',
}

function readPath(tree: TranslationTree, path: string): string {
  const value = path.split('.').reduce<string | TranslationTree | undefined>((current, segment) => {
    if (!current || typeof current === 'string') return undefined
    return current[segment]
  }, tree)

  return typeof value === 'string' ? value : ''
}

function kvKey(value: string): string {
  return value.replaceAll('-', '_')
}

function parseProfile(value: string | undefined): CharacterProfileText[] {
  if (!value) return []

  try {
    const parsed = JSON.parse(value)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function normalizeVisualUrl(value: string | undefined): string {
  if (!value) return ''
  if (value.startsWith('//')) return `https:${value}`
  return value
}

function fileNameFromUrl(value: string): string {
  const [path] = value.split(/[?#]/, 1)
  return path?.split('/').pop() ?? ''
}

export function defaultCharacterKvData(): CharacterKvData {
  return {
    switches: { ...defaultSwitches },
    profiles: {},
    visuals: {},
  }
}

export async function fetchCharacterKvData(): Promise<CharacterKvData> {
  const response = await $fetch<RemoteKvResponse>('https://kv1.biligames.com/x/kv-frontend/namespace/data', {
    query: {
      appKey: '555.187',
      nscode: 20,
      versionId: '',
      unlimit: 'true',
    },
  })

  if (response.code !== 0 || !response.data?.data) {
    return defaultCharacterKvData()
  }

  const raw = response.data.data
  const next = defaultCharacterKvData()

  characterBandSlugs.forEach((slug) => {
    const value = raw[`switch.${kvKey(slug)}`]
    next.switches[slug] = value === undefined ? next.switches[slug] : value === 'true'
  })

  Object.entries(raw).forEach(([key, value]) => {
    if (key.startsWith('visual.')) {
      next.visuals[key.slice('visual.'.length)] = normalizeVisualUrl(value)
      return
    }

    if (!key.startsWith('switch.')) {
      next.profiles[key] = parseProfile(value)
    }
  })

  return next
}

export function useCharacter() {
  const site = useSiteStore()
  const { locale } = storeToRefs(site)
  const { asset, bandLogo, bandWhiteLogo } = useSiteAssets()

  const characterLocale = computed(() => locale.value)
  const profileLocaleKey = computed(() => localeProfileKeyMap[locale.value])

  function ct(path: string): string {
    return readPath(characterMessages[characterLocale.value], path)
  }

  function characterImage(name: string): string {
    const normalized = name.replace(/^\//, '').replace(/^\.\.\/images\//, '')

    if (normalized.startsWith('i18n/')) {
      return `/images/${characterLocale.value}/${normalized.slice('i18n/'.length)}`
    }

    return `/images/${normalized}`
  }

  function findCharacterBand(slug: string | string[] | undefined): CharacterBandEntry | undefined {
    const routeSlug = Array.isArray(slug) ? slug[0] : slug
    return characterBands.find((band) => band.routeSlug === routeSlug || band.slug === routeSlug)
  }

  function findCharacterMember(band: CharacterBandEntry, slug: string | string[] | undefined): CharacterMemberEntry | undefined {
    const routeSlug = Array.isArray(slug) ? slug[0] : slug
    return band.members.find((member) => member.routeSlug === routeSlug)
  }

  function sourceBand(band: CharacterBandEntry): BandInfo {
    return bands.find((item) => item.key === band.bandKey) ?? bands[0]
  }

  function bandHref(band: CharacterBandEntry): string {
    return `/character/${band.routeSlug}/`
  }

  function memberHref(band: CharacterBandEntry, member: CharacterMemberEntry): string {
    return `/character/${band.routeSlug}/${member.routeSlug}/`
  }

  function bandTitle(band: CharacterBandEntry): string {
    return ct(band.titleKey)
  }

  function bandVisual(band: CharacterBandEntry): string {
    return asset(sourceBand(band).visual)
  }

  function bandLogoSrc(band: CharacterBandEntry): string {
    return bandLogo(sourceBand(band))
  }

  function bandWhiteLogoSrc(band: CharacterBandEntry): string {
    return bandWhiteLogo(sourceBand(band))
  }

  function memberName(band: CharacterBandEntry, member: CharacterMemberEntry): string {
    return ct(`${band.slug}.${member.routeSlug}`)
  }

  function memberListText(band: CharacterBandEntry, member: CharacterMemberEntry): string {
    return `${member.role} ${memberName(band, member).replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()}`
  }

  function memberCv(band: CharacterBandEntry, member: CharacterMemberEntry): string {
    return ct(`${band.slug}.${member.routeSlug}-cv`)
  }

  function profileKey(band: CharacterBandEntry, member: CharacterMemberEntry): string {
    return `${kvKey(band.slug)}.${kvKey(member.routeSlug)}`
  }

  function visualKey(member: CharacterMemberEntry): string {
    return kvKey(member.routeSlug)
  }

  function profileValue(profile: CharacterProfileText[] | undefined, index: number): string {
    return profile?.[index]?.[profileLocaleKey.value] ?? ''
  }

  function descriptionValue(profile: CharacterProfileText[] | undefined): string {
    return profileValue(profile, 0).replaceAll('-', '‑')
  }

  function profileRows(profile: CharacterProfileText[] | undefined) {
    return profileKeys
      .map((key, index) => ({
        label: ct(`info-title.${key}`),
        value: profileValue(profile, index + 1),
      }))
      .filter((row) => row.value)
  }

  function localMemberVisual(member: CharacterMemberEntry, suffix = ''): string {
    return characterImage(`common/index/img_${member.assetSlug}${suffix}.png`)
  }

  function navMemberImage(member: CharacterMemberEntry): string {
    return characterImage(`common/index/nav_${member.assetSlug}.png`)
  }

  function remoteMemberVisual(kv: CharacterKvData | null | undefined, member: CharacterMemberEntry): string {
    const value = kv?.visuals[visualKey(member)]
    if (!value) {
      return localMemberVisual(member, '_2')
    }

    const fileName = fileNameFromUrl(value)
    if (!fileName || fileName === placeholderVisualFile) {
      return localMemberVisual(member, '_2')
    }

    return localVisualFiles.has(fileName) ? `/images/common/visual/${fileName}` : value
  }

  function isBandOpen(kv: CharacterKvData | null | undefined, band: CharacterBandEntry): boolean {
    return kv?.switches[band.slug] ?? true
  }

  function orderedMembers(band: CharacterBandEntry) {
    return memberDisplayOrder
      .map((index) => band.members[index])
      .filter((member): member is CharacterMemberEntry => Boolean(member))
  }

  return {
    bandHref,
    bandLogoSrc,
    bandTitle,
    bandVisual,
    bandWhiteLogoSrc,
    characterBands,
    characterImage,
    ct,
    descriptionValue,
    findCharacterBand,
    findCharacterMember,
    isBandOpen,
    localMemberVisual,
    memberCv,
    memberHref,
    memberListText,
    memberName,
    navMemberImage,
    orderedMembers,
    profileKey,
    profileRows,
    remoteMemberVisual,
  }
}
