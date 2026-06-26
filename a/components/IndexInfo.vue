<script setup lang="ts">
import { useSiteStore } from '~/stores/site'
import type { RemoteNewsItem } from '~/composables/useNewsApi'

const site = useSiteStore()
const { fallbackNewsList, fetchNewsPage, newsDateParts, newsHref } = useNewsApi()

const homeNewsItems = ref<RemoteNewsItem[]>(fallbackNewsList(site.locale, 2))
const hasNews = computed(() => homeNewsItems.value.length > 0)

async function loadHomeNews() {
  try {
    const page = await fetchNewsPage(1, 2, site.locale)
    homeNewsItems.value = page.list.length > 0 ? page.list : fallbackNewsList(site.locale, 2)
  } catch {
    homeNewsItems.value = fallbackNewsList(site.locale, 2)
  }
}

watch(() => site.locale, () => {
  void loadHomeNews()
}, { immediate: true })
</script>

<template>
  <section class="p-index__info">
    <div class="p-index__info-bg">
      <div class="c-deco__slash c-deco__slash--a" data-id="is1">
        <span v-for="line in 5" :key="`a-${line}`" class="c-deco__slash-line" :class="`c-deco__slash-line--${line}`" />
      </div>
      <div class="c-deco__slash c-deco__slash--c" data-id="is2" data-delay=".5">
        <span v-for="line in 3" :key="`c-${line}`" class="c-deco__slash-line" :class="`c-deco__slash-line--${line}`" />
      </div>
      <div class="c-deco__shadow">
        <span class="c-deco__diamond c-deco__diamond--line-white-thick-large"><span class="c-deco__diamond-body" data-id="id1" data-repeat-delay="1" /></span>
        <span class="c-deco__diamond c-deco__diamond--white"><span class="c-deco__diamond-body" data-id="id2" data-delay=".5" data-repeat-delay="1" /></span>
        <span class="c-deco__circle c-deco__circle--white"><span class="c-deco__circle-body" data-id="ic1" data-repeat-delay="1" /></span>
      </div>
    </div>

    <div class="p-index__info-content">
      <div class="p-index__info-inner">
        <div v-if="hasNews" class="p-index__news" id="news">
          <div class="p-index__news-content">
            <h2 class="p-index__news-heading">
              {{ site.t('header.news') }}
              <SvgBandStars />
            </h2>
            <div class="p-index__news-archive c-news-archive">
              <ul class="p-index__news-archive-list c-news-archive__list">
                <li v-for="news in homeNewsItems" :key="news.news_id" class="p-index__news-archive-item c-news-archive__item">
                  <a :href="newsHref(news.news_id)" class="p-index__news-archive-anchor c-news-archive__anchor" target="_self">
                    <div class="p-index__news-archive-inner c-news-archive__inner">
                      <p class="p-index__news-archive-date c-news-archive__date">
                        {{ newsDateParts(news.publish_time).primary }}
                        <span class="md">{{ newsDateParts(news.publish_time).secondary }}</span>
                      </p>
                      <p class="p-index__news-archive-title c-news-archive__title">{{ news.title }}</p>
                    </div>
                  </a>
                </li>
              </ul>
            </div>
            <div class="p-index__news-nav">
              <a href="/news/">
                {{ site.t('other.allnews') }}
                <span class="c-oval-button c-oval-button--navy c-oval-button--arrow">
                  <span class="c-oval-button__icon" />
                </span>
              </a>
            </div>
          </div>
        </div>

        <div class="p-index__sns">
          <div class="p-index__sns-content">
            <h2 class="p-index__sns-heading">
              {{ site.t('other.official') }}
              <SvgBandStars />
            </h2>
            <ul class="p-index__sns-list">
              <li v-for="link in site.socialLinks" :key="link.name" class="p-index__sns-item">
                <a class="p-index__sns-anchor" :class="`p-index__sns-anchor--${link.name}`" :href="link.url" target="_blank" rel="noopener">
                  <span class="p-index__sns-icon c-sns-icon c-sns-icon--white" :class="`c-sns-icon--${link.name}`" />
                  <span class="p-index__sns-name">{{ link.title }}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
