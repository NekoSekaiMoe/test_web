<script setup lang="ts">
import type { RemoteNewsDetail } from '~/composables/useNewsApi'

const site = useSiteStore()
const route = useRoute()
const { fallbackNewsDetail, fetchNewsDetail, newsDateParts } = useNewsApi()
const { setLocale } = useSiteEffects({ enableIndexAnimations: false })

const newsId = computed(() => typeof route.query.id === 'string' ? route.query.id : '')
const { data: detail } = await useAsyncData<RemoteNewsDetail | null>('news-detail', async () => {
  if (!newsId.value) {
    return fallbackNewsDetail('', site.locale)
  }

  try {
    return await fetchNewsDetail(newsId.value, site.locale)
  } catch {
    return fallbackNewsDetail(newsId.value, site.locale)
  }
}, {
  default: () => fallbackNewsDetail(newsId.value, site.locale),
  watch: [newsId, () => site.locale],
})
</script>

<template>
  <div class="l-container l-container--sub">
    <SiteHeader is-subpage @set-locale="setLocale" />
    <main class="l-main">
      <div class="l-subpage p-news">
        <h1 class="l-subpage__heading p-news__heading">
          <span class="l-subpage__heading-en p-news__heading-en">{{ site.t('header.news') }}</span>
          <SvgBandStars />
        </h1>

        <div class="l-subpage__body p-news__body">
          <div class="p-news__single">
            <article class="p-news__single-article">
              <div class="p-news__single-inner">
                <div class="p-news__single-heading">
                  <p class="p-news__single-date">
                    {{ newsDateParts(detail?.publish_time).primary }}
                    <span class="md">{{ newsDateParts(detail?.publish_time).secondary }}</span>
                  </p>
                  <h1 class="p-news__single-title" style="font-weight: 600">{{ detail?.title }}</h1>
                </div>
                <div class="p-news__single-body" style="font-size: 20px" v-html="detail?.content" />
              </div>
            </article>
          </div>

          <div class="p-news__all">
            <a href="/news/">
              {{ site.t('other.allnews') }}
              <span class="c-circle-button c-circle-button--gray c-circle-button--left-arrow" />
            </a>
          </div>
        </div>
      </div>
    </main>
    <SiteFooter is-subpage />
    <YoutubeModal />
  </div>
</template>
