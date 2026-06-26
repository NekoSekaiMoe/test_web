<script setup lang="ts">
import { EffectFade } from 'swiper/modules'
import type { Swiper as SwiperInstance } from 'swiper/types'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { bands } from '~/data/site'
import { useSiteStore } from '~/stores/site'
import type { BandInfo, BandKey, CharacterInfo } from '~/types/site'

import 'swiper/css'
import 'swiper/css/effect-fade'

const site = useSiteStore()
const { bandLogo } = useSiteAssets()

const mainSwiper = shallowRef<SwiperInstance | null>(null)
const visualSwipers = shallowRef<Array<SwiperInstance | null>>([])
const nameSwipers = shallowRef<Array<SwiperInstance | null>>([])

const characterButtonOrders: Record<BandKey, number[]> = {
  mygo: [3, 1, 5, 2, 4],
  avemujica: [3, 5, 2, 4, 1],
  mewtype: [3, 5, 1, 4, 2],
  millsage: [3, 5, 1, 2, 4],
  ikkadumbrock: [3, 5, 1, 2, 4],
}

const fadeModules = [EffectFade]

const characterHref = (band: BandInfo, member: CharacterInfo) => `/character/${band.routeSlug}/${member.routeSlug}/`

function emitCharacterChange(bandIndex: number, memberIndex: number, includeMain: boolean) {
  if (!import.meta.client) return

  window.dispatchEvent(new CustomEvent('bdon:character-change', {
    detail: {
      bandIndex,
      includeMain,
      memberIndex,
    },
  }))
}

function bandTitle(band: BandInfo) {
  return site.t(`${band.i18nKey}.title`)
}

function memberListName(member: CharacterInfo) {
  return site.t(member.displayKey.replace(/-all$/, ''))
}

function navBandTitle(band: BandInfo) {
  return site.t(`${band.i18nKey}.title`)
}

function memberOrderClass(band: BandInfo, memberIndex: number) {
  return `order-${characterButtonOrders[band.key][memberIndex] ?? memberIndex + 1}`
}

function selectBand(index: number) {
  if (mainSwiper.value && mainSwiper.value.activeIndex !== index) {
    mainSwiper.value.slideTo(index)
    return
  }

  site.selectBand(index)
  const band = bands[index]
  if (band) {
    emitCharacterChange(index, site.bandCharacterIndex(band.key), true)
  }
}

function selectCharacter(bandIndex: number, memberIndex: number) {
  const band = bands[bandIndex]
  if (!band) return

  const visualSwiper = visualSwipers.value[bandIndex]
  const nameSwiper = nameSwipers.value[bandIndex]
  let didChangeVisual = false

  if (visualSwiper && visualSwiper.activeIndex !== memberIndex) {
    didChangeVisual = true
    visualSwiper.slideTo(memberIndex)
  }

  if (nameSwiper && nameSwiper.activeIndex !== memberIndex) {
    nameSwiper.slideTo(memberIndex)
  }

  site.selectCharacter(band.key, memberIndex)
  if (!didChangeVisual) {
    emitCharacterChange(bandIndex, memberIndex, false)
  }
}

function onMainSwiper(swiper: SwiperInstance) {
  mainSwiper.value = swiper
  if (swiper.activeIndex !== site.activeBandIndex) {
    swiper.slideTo(site.activeBandIndex, 0)
  }
}

function onMainSlideChange(swiper: SwiperInstance) {
  site.selectBand(swiper.activeIndex)
  const band = bands[swiper.activeIndex]
  if (band) {
    emitCharacterChange(swiper.activeIndex, site.bandCharacterIndex(band.key), true)
  }
}

function onVisualSwiper(bandIndex: number, swiper: SwiperInstance) {
  visualSwipers.value[bandIndex] = swiper
  const band = bands[bandIndex]
  if (!band) return

  const memberIndex = site.bandCharacterIndex(band.key)
  if (swiper.activeIndex !== memberIndex) {
    swiper.slideTo(memberIndex, 0)
  }
}

function onNameSwiper(bandIndex: number, swiper: SwiperInstance) {
  nameSwipers.value[bandIndex] = swiper
  const band = bands[bandIndex]
  if (!band) return

  const memberIndex = site.bandCharacterIndex(band.key)
  if (swiper.activeIndex !== memberIndex) {
    swiper.slideTo(memberIndex, 0)
  }
}

function onCharacterSlideChange(bandIndex: number, swiper: SwiperInstance) {
  const band = bands[bandIndex]
  if (!band) return

  const nameSwiper = nameSwipers.value[bandIndex]
  if (nameSwiper && nameSwiper.activeIndex !== swiper.activeIndex) {
    nameSwiper.slideTo(swiper.activeIndex)
  }

  site.selectCharacter(band.key, swiper.activeIndex)
  emitCharacterChange(bandIndex, swiper.activeIndex, false)
}
</script>

<template>
  <section class="p-index__character" id="character">
      <h2 class="p-index__character-heading">
        {{ site.t('header.character') }}
        <SvgBandStars />
      </h2>

      <nav class="p-index__character-nav p-index__character-nav--top">
        <ul class="p-index__character-nav-list">
          <li v-for="(band, index) in bands" :key="band.key" class="p-index__character-nav-item">
            <button
              type="button"
              class="p-index__character-nav-button"
              :class="[`p-index__character-nav-button--${band.className}`, { 'is-active': site.activeBandIndex === index }]"
              @click="selectBand(index)"
            >
              {{ navBandTitle(band) }}
            </button>
          </li>
        </ul>
      </nav>

      <div class="p-index__character-slider">
        <Swiper
          :modules="fadeModules"
          :slides-per-view="1"
          effect="fade"
          :fade-effect="{ crossFade: true }"
          :speed="10"
          :allow-touch-move="false"
          class="p-index__character-main-swiper"
          @swiper="onMainSwiper"
          @slideChange="onMainSlideChange"
        >
          <SwiperSlide
            v-for="(band, bandIndex) in bands"
            :key="band.key"
            :class="`swiper-slide--${band.className}`"
          >
            <div class="p-index__character-band">
              <h3 class="p-index__character-band-logo">
                <img :src="bandLogo(band)" :alt="bandTitle(band)">
              </h3>
              <p class="p-index__character-band-catch">
                <template v-for="(key, descIndex) in band.descKeys" :key="key">
                  <span v-html="site.t(key)" />
                  <br v-if="descIndex < band.descKeys.length - 1">
                </template>
              </p>
            </div>

            <div class="p-index__character-frame">
              <div class="p-index__character-tag">
                <img :src="band.tag" :alt="bandTitle(band)">
              </div>

              <div class="p-index__character-visual">
                <Swiper
                  :slides-per-view="1"
                  :speed="10"
                  :allow-touch-move="false"
                  class="swiper-visual"
                  @swiper="(swiper) => onVisualSwiper(bandIndex, swiper)"
                  @slideChange="(swiper) => onCharacterSlideChange(bandIndex, swiper)"
                >
                  <SwiperSlide
                    v-for="member in band.members"
                    :key="member.slug"
                    :class="`swiper-slide--${member.offsetClass || member.slug}`"
                  >
                    <div class="p-index__character-visual-container">
                      <div class="p-index__character-visual-bg">
                        <img :src="member.bg" alt="">
                      </div>
                      <div class="p-index__character-visual-mask">
                        <span class="p-index__character-visual-body">
                          <img :src="member.image" :alt="member.en">
                        </span>
                      </div>
                    </div>
                    <a class="p-index__character-visual-anchor" :href="characterHref(band, member)">
                      <span class="label">Profile</span>
                      <span class="arrow" />
                    </a>
                  </SwiperSlide>
                </Swiper>
              </div>

              <div class="p-index__character-detail">
                <div class="p-index__character-name">
                  <Swiper
                    :slides-per-view="1"
                    :speed="10"
                    :allow-touch-move="false"
                    class="swiper-name"
                    @swiper="(swiper) => onNameSwiper(bandIndex, swiper)"
                  >
                    <SwiperSlide
                      v-for="member in band.members"
                      :key="member.slug"
                      :class="`swiper-slide--${member.slug}`"
                    >
                      <div class="p-index__character-name-container">
                        <p class="en">{{ member.en }}</p>
                        <h4 class="ja">
                          <span class="position">{{ member.role }}</span>
                          <span class="name" v-html="site.t(member.displayKey)" />
                        </h4>
                        <p v-if="member.cvKey" class="cv">
                          <span>CV.</span>
                          {{ site.t(member.cvKey) }}
                        </p>
                      </div>
                    </SwiperSlide>
                  </Swiper>
                </div>

                <nav class="p-index__character-select">
                  <ul>
                    <li v-for="(member, memberIndex) in band.members" :key="member.slug" :class="memberOrderClass(band, memberIndex)">
                      <button
                        type="button"
                        :class="{ 'is-active': site.bandCharacterIndex(band.key) === memberIndex }"
                        @click="selectCharacter(bandIndex, memberIndex)"
                      >
                        <img :src="member.nav" :alt="member.en">
                      </button>
                    </li>
                  </ul>
                </nav>

                <div class="p-index__character-member">
                  <p>
                    <img :src="bandLogo(band)" :alt="bandTitle(band)">
                  </p>
                  <ul>
                    <li v-for="member in band.members" :key="member.slug">
                      {{ member.role }} <span v-html="memberListName(member)" />
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="p-index__character-marquee">
              <div class="p-index__character-marquee-text" />
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      <nav class="p-index__character-nav p-index__character-nav--bottom">
        <ul class="p-index__character-nav-list">
          <li v-for="(band, index) in bands" :key="band.key" class="p-index__character-nav-item">
            <button
              type="button"
              class="p-index__character-nav-button"
              :class="[`p-index__character-nav-button--${band.className}`, { 'is-active': site.activeBandIndex === index }]"
              @click="selectBand(index)"
            >
              {{ navBandTitle(band) }}
            </button>
          </li>
        </ul>
      </nav>
  </section>
</template>
