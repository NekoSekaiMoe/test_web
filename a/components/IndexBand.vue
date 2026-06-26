<script setup lang="ts">
import { bands } from '~/data/site'
import { useSiteStore } from '~/stores/site'

const site = useSiteStore()
const { bandWhiteLogo } = useSiteAssets()

function memberNameKey(member: { displayKey: string }): string {
  return member.displayKey.replace(/-all$/, '')
}
</script>

<template>
  <section class="p-index__band" id="band">
    <h2 class="p-index__band-heading">
      {{ site.t('header.band') }}
      <SvgBandStars />
    </h2>

    <div class="p-index__band-description">
      <p>{{ site.t('band.text') }}</p>
      <ul>
        <li v-for="band in bands" :key="band.key">
          {{ site.t(`${band.i18nKey}.title`) }}
        </li>
      </ul>
    </div>

    <ul class="p-index__band-list">
      <li v-for="(band, index) in bands" :key="band.key" class="p-index__band-item">
        <div v-if="index === 0" class="p-index__band-bg">
          <div class="c-deco__slash c-deco__slash--b" data-id="bs">
            <span
              v-for="line in 5"
              :key="line"
              class="c-deco__slash-line"
              :class="[`c-deco__slash-line--${line}`, 'c-deco__slash-line--navy']"
            />
          </div>
          <span class="line-text"><img src="/common/index/txt_band_line.png" alt=""></span>
          <span class="grad-text"><img src="/common/index/txt_band_grad.png" alt=""></span>
        </div>

        <div class="p-index__band-detail" :class="`p-index__band-detail--${band.className}`">
          <div class="p-index__band-detail-inner">
            <div class="p-index__band-visual">
              <img :src="band.visual" alt="">
            </div>

            <div class="p-index__band-content">
              <h3 class="p-index__band-logo">
                <img :src="bandWhiteLogo(band)" alt="">
              </h3>
              <h4 class="p-index__band-name">
                {{ site.t(`${band.i18nKey}.title`) }}
                <span>{{ site.t(`${band.i18nKey}.subtitle`) }}</span>
              </h4>
              <ul class="p-index__band-member">
                <li v-for="member in band.members" :key="member.slug" class="p-index__band-member-name">
                  {{ member.role }} {{ site.t(memberNameKey(member)) }}
                </li>
              </ul>
            </div>

            <a class="p-index__band-anchor is-visible" :href="`/character/${band.routeSlug}/`">
              <span class="c-oval-button c-oval-button--white c-oval-button--arrow">
                <span class="c-oval-button__icon" />
              </span>
            </a>
          </div>
        </div>
      </li>
    </ul>
  </section>
</template>
