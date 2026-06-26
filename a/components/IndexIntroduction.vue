<script setup lang="ts">
import { useSiteStore } from '~/stores/site'

const site = useSiteStore()
const { asset } = useSiteAssets()

const backgroundEmbedUrl = computed(() => {
  const id = site.currentYoutubeId
  const params = new URLSearchParams({
    autoplay: '1',
    controls: '0',
    loop: '1',
    mute: '1',
    playsinline: '1',
    playlist: id,
    rel: '0',
  })

  return `https://www.youtube.com/embed/${encodeURIComponent(id)}?${params.toString()}`
})

const thumbnailUrl = computed(() => `https://i.ytimg.com/vi/${site.currentYoutubeId}/maxresdefault.jpg`)
</script>

<template>
  <div class="p-index__bg p-index__bg--grad-purple">
    <div class="p-index__bg-layer" />

    <section class="p-index__opening" aria-label="Opening">
      <div class="p-index__opening-bg">
        <div class="c-deco__slash c-deco__slash--a" data-id="os">
          <span v-for="line in 5" :key="line" class="c-deco__slash-line" :class="`c-deco__slash-line--${line}`" />
        </div>
        <div class="c-deco__shadow">
          <span class="c-deco__circle c-deco__circle--white c-deco__circle--white-1"><span class="c-deco__circle-body" data-id="oc1" data-repeat-delay="1" /></span>
          <span class="c-deco__circle c-deco__circle--white c-deco__circle--white-2"><span class="c-deco__circle-body" data-id="oc2" data-delay=".5" data-repeat-delay="1" /></span>
          <span class="c-deco__circle c-deco__circle--white c-deco__circle--white-3"><span class="c-deco__circle-body" data-id="oc3" data-repeat-delay="1" /></span>
          <span class="c-deco__circle c-deco__circle--white c-deco__circle--white-4"><span class="c-deco__circle-body" data-id="oc4" data-delay=".5" data-repeat-delay="1" /></span>
          <span class="c-deco__star c-deco__star--white c-deco__star--white-1"><span class="c-deco__star-body" data-id="os1" data-delay=".75" data-repeat-delay="1" /></span>
          <span class="c-deco__star c-deco__star--white c-deco__star--white-2"><span class="c-deco__star-body" data-id="os2" data-delay=".75" data-repeat-delay="1" /></span>
          <span class="c-deco__star c-deco__star--line-white c-deco__star--line-white-1"><span class="c-deco__star-body" data-id="os3" data-delay=".75" data-repeat-delay="1" /></span>
          <span class="c-deco__star c-deco__star--line-white c-deco__star--line-white-2"><span class="c-deco__star-body" data-id="os4" data-delay=".75" data-repeat-delay="1" /></span>
          <span class="c-deco__diamond c-deco__diamond--double-white"><span class="c-deco__diamond-body" data-id="od1" data-delay=".5" data-repeat-delay="1" /></span>
          <span class="c-deco__diamond c-deco__diamond--line-white-thick-small"><span class="c-deco__diamond-body" data-id="od2" data-repeat-delay="1" /></span>
          <span class="c-deco__diamond c-deco__diamond--line-white-thick-large"><span class="c-deco__diamond-body" data-id="od3" data-repeat-delay="1" /></span>
        </div>
      </div>
      <div class="p-index__opening-inner">
        <figure class="p-index__opening-image">
          <img src="/img/img_introduction_opening.885306e4.png" alt="">
        </figure>
        <div class="p-index__opening-text">
          <p class="text--top">
            <SvgOpeningText part="top" />
          </p>
          <p class="text--bottom">
            <SvgBandStars class="star" />
            <SvgOpeningText part="bottom" />
          </p>
        </div>
      </div>
    </section>

    <section class="p-index__introduction" id="introduction">
      <div class="p-index__introduction-content">
        <div class="p-index__introduction-bg">
          <div class="c-deco__shadow">
            <span class="c-deco__circle c-deco__circle--white c-deco__circle--white-1"><span class="c-deco__circle-body" data-id="ic1" data-delay=".5" data-repeat-delay="1" /></span>
            <span class="c-deco__circle c-deco__circle--white c-deco__circle--white-2"><span class="c-deco__circle-body" data-id="ic2" data-repeat-delay="1" /></span>
            <span class="c-deco__diamond c-deco__diamond--white"><span class="c-deco__diamond-body" data-id="id1" data-repeat-delay="1" /></span>
            <span class="c-deco__diamond c-deco__diamond--double-white"><span class="c-deco__diamond-body" data-id="id2" data-delay=".5" data-repeat-delay="1" /></span>
            <span class="c-deco__diamond c-deco__diamond--line-white-thin"><span class="c-deco__diamond-body" data-id="id3" data-delay=".5" data-repeat-delay="1" /></span>
            <span class="c-deco__star c-deco__star--white"><span class="c-deco__star-body" data-id="is1" data-repeat-delay="1" /></span>
            <span class="c-deco__star c-deco__star--line-white"><span class="c-deco__star-body" data-id="is2" data-repeat-delay="1" /></span>
          </div>
          <div class="c-deco__slash c-deco__slash--b" data-id="is">
            <span v-for="line in 5" :key="line" class="c-deco__slash-line" :class="`c-deco__slash-line--${line}`" />
          </div>
        </div>

        <div class="p-index__introduction-content-inner">
          <div class="p-index__introduction-text">
            <h2 class="p-index__introduction-heading">
              {{ site.t('introduction.title') }}
              <SvgBandStars />
            </h2>

            <picture class="p-index__introduction-catch p-index__introduction-catch--ja">
              <source :srcset="asset('i18n/sp/index/txt_introduction.png')" media="(max-width: 1024px)">
              <img :src="asset('i18n/pc/index/txt_introduction.png')" alt="">
            </picture>

            <p v-if="site.locale !== 'en-US'" class="p-index__introduction-catch p-index__introduction-catch--en">
              {{ site.t('introduction.text1') }}
              <br class="u-display__none--pc u-display__block--sp">
              {{ site.t('introduction.text2') }}
            </p>
          </div>

          <div class="p-index__introduction-movie">
            <div class="youtube-api" :id="`youtube-${site.currentYoutubeId}`" :data-id="site.currentYoutubeId">
              <iframe
                :src="backgroundEmbedUrl"
                title="YouTube background movie"
                frameborder="0"
                allow="autoplay; encrypted-media; picture-in-picture"
                tabindex="-1"
                aria-hidden="true"
              />
            </div>
            <picture class="p-index__introduction-movie-thumbnail" aria-hidden="true">
              <img :src="thumbnailUrl" alt="" loading="lazy">
            </picture>
            <button class="p-index__introduction-movie-play js-youtube" type="button" :data-id="site.currentYoutubeId" @click="site.openYoutube()">
              <span class="c-oval-button c-oval-button--white c-oval-button--play">
                <span class="c-oval-button__icon" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
