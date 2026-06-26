<script setup lang="ts">
import type { RemoteNewsPage } from '~/composables/useNewsApi'

const site = useSiteStore()
const route = useRoute()
const router = useRouter()
const { fetchNewsPage, fallbackNewsPage, newsDateParts, newsHref, paginationItems } = useNewsApi()
const { setLocale } = useSiteEffects({ enableIndexAnimations: false })

const pageSize = 20
const currentPage = ref(Number(route.query.page) > 0 ? Number(route.query.page) : 1)
const { data: newsPage } = await useAsyncData<RemoteNewsPage>('news-page', async () => {
  try {
    return await fetchNewsPage(currentPage.value, pageSize, site.locale)
  } catch {
    return fallbackNewsPage(site.locale, currentPage.value, pageSize)
  }
}, {
  default: () => fallbackNewsPage(site.locale, currentPage.value, pageSize),
  watch: [currentPage, () => site.locale],
})

const newsItems = computed(() => newsPage.value?.list ?? [])
const totalPages = computed(() => {
  const page = newsPage.value
  if (!page) return 1
  return Math.max(1, Math.ceil(page.total_count / page.page_size))
})
const pageButtons = computed(() => paginationItems(currentPage.value, totalPages.value))

function syncRoutePage(page: number) {
  if (!import.meta.client) return

  router.replace({
    path: '/news/',
    query: {
      ...route.query,
      page: page > 1 ? String(page) : undefined,
    },
  })
}

function goToPage(page: number) {
  if (page === currentPage.value || page < 1 || page > totalPages.value) return
  currentPage.value = page
  syncRoutePage(page)
}

function prevPage() {
  goToPage(currentPage.value - 1)
}

function nextPage() {
  goToPage(currentPage.value + 1)
}

watch(() => route.query.page, (page) => {
  const nextPageValue = Number(page) > 0 ? Number(page) : 1
  if (nextPageValue === currentPage.value) return
  currentPage.value = nextPageValue
})

watch(() => site.locale, () => {
  currentPage.value = 1
  syncRoutePage(1)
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

        <div v-if="newsItems.length > 0" class="l-subpage__body p-news__body">
          <div class="p-news__archive c-news-archive">
            <ul class="p-news__archive-list c-news-archive__list">
              <li v-for="news in newsItems" :key="news.news_id" class="p-news__archive-item c-news-archive__item">
                <a class="p-news__archive-anchor c-news-archive__anchor" :href="newsHref(news.news_id)" target="_self">
                  <div class="p-news__archive-inner c-news-archive__inner">
                    <p class="p-news__archive-date c-news-archive__date">
                      {{ newsDateParts(news.publish_time).primary }}
                      <span class="md">{{ newsDateParts(news.publish_time).secondary }}</span>
                    </p>
                    <p class="p-index__news-archive-title c-news-archive__title">{{ news.title }}</p>
                  </div>
                </a>
              </li>
            </ul>
          </div>

          <div class="pagination">
            <p :class="{ disable: currentPage === 1 }" @click="prevPage">{{ site.t('other.prev') }}</p>
            <p
              v-for="(page, index) in pageButtons"
              :key="`${page}-${index}`"
              class="btn"
              :class="{ active: currentPage === page, disable: page === '...' }"
              @click="page !== '...' && goToPage(page)"
            >
              {{ page }}
            </p>
            <p :class="{ disable: currentPage === totalPages }" @click="nextPage">{{ site.t('other.next') }}</p>
          </div>
        </div>
      </div>
    </main>
    <SiteFooter is-subpage />
    <YoutubeModal />
  </div>
</template>
