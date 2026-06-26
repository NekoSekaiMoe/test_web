<script setup lang="ts">
import { useSiteStore } from '~/stores/site'

const site = useSiteStore()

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
  <section class="p-index__movie">
    <div class="p-index__movie-inner">
      <h2 class="p-index__movie-heading">
        <img src="/common/index/ttl_movie.svg" alt="Movie">
      </h2>

      <div class="p-index__movie__slider">
        <div class="swiper site-basic-slider">
          <ul class="swiper-wrapper">
            <li class="swiper-slide">
            <div class="swiper-slide-inner">
              <div class="swiper-slide-youtube-api" :id="`youtube-${site.currentYoutubeId}`" :data-id="site.currentYoutubeId">
                <iframe
                  :src="backgroundEmbedUrl"
                  title="YouTube background movie"
                  frameborder="0"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  tabindex="-1"
                  aria-hidden="true"
                />
              </div>
              <picture class="p-index__movie-thumbnail" aria-hidden="true">
                <img :src="thumbnailUrl" alt="" loading="lazy">
              </picture>
              <button class="p-index__movie-play js-youtube" type="button" :data-id="site.currentYoutubeId" @click="site.openYoutube()">
                <span class="c-oval-button c-oval-button--white c-oval-button--play">
                  <span class="c-oval-button__icon" />
                </span>
              </button>
            </div>
            </li>
          </ul>
          <div class="swiper-nav">
            <button class="swiper-button-prev c-circle-button c-circle-button--navy c-circle-button--left-arrow" type="button" :aria-label="site.t('other.prev')" />
            <div class="swiper-pagination" />
            <button class="swiper-button-next c-circle-button c-circle-button--navy c-circle-button--right-arrow" type="button" :aria-label="site.t('other.next')" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
