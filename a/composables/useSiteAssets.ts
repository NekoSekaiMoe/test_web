import { storeToRefs } from 'pinia'
import { computed } from 'vue'
import type { BandInfo, LocaleCode } from '~/types/site'
import { useSiteStore } from '~/stores/site'

const localizedBandLogoLocales: LocaleCode[] = ['en-US', 'ko-KR']

function normalizeAssetName(name: string): string {
  return name.replace(/^\//, '')
}

export function useSiteAssets() {
  const site = useSiteStore()
  const { locale } = storeToRefs(site)

  function asset(name: string): string {
    const normalized = normalizeAssetName(name)

    if (normalized.startsWith('i18n/')) {
      return `/images/${locale.value}/${normalized.slice('i18n/'.length)}`
    }

    return `/${normalized}`
  }

  const bangDreamOnLogo = computed(() => asset('i18n/common/logo_bang-dream-on.png'))
  const heroReleaseText = computed(() => asset(`i18n/common/index/txt_hero_release.${locale.value === 'en-US' ? 'svg' : 'png'}`))
  const footerLogo = computed(() => asset(`i18n/common/footer/logo.${locale.value === 'en-US' ? 'svg' : 'png'}`))

  function bandLogo(band: Pick<BandInfo, 'key' | 'logo'>): string {
    if (band.key === 'ikkadumbrock' && localizedBandLogoLocales.includes(locale.value)) {
      return asset('i18n/common/logo_ikkadumbrock.png')
    }

    return asset(band.logo)
  }

  function bandWhiteLogo(band: Pick<BandInfo, 'key' | 'whiteLogo'>): string {
    if (band.key === 'ikkadumbrock' && localizedBandLogoLocales.includes(locale.value)) {
      return asset('i18n/common/logo_ikkadumbrock_white.png')
    }

    return asset(band.whiteLogo)
  }

  return {
    asset,
    bangDreamOnLogo,
    heroReleaseText,
    footerLogo,
    bandLogo,
    bandWhiteLogo,
  }
}
