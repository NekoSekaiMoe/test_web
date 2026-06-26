import { storeToRefs } from 'pinia'
import { newsItems } from '~/data/site'
import { useSiteStore } from '~/stores/site'
import type { LocaleCode } from '~/types/site'

type NewsApiLang = 'en' | 'ko' | 'zh' | 'cn'
type PaginationItem = number | '...'

interface NewsApiResponse<T> {
  code: number
  data?: T
  message?: string
  msg?: string
}

export interface RemoteNewsItem {
  news_id: string
  game_base_id?: number
  game_name?: string
  type?: number
  title: string
  publish_time: string
  is_top?: number
}

export interface RemoteNewsPage {
  page_number: number
  page_size: number
  total_count: number
  list: RemoteNewsItem[]
}

export interface RemoteNewsDetail extends RemoteNewsItem {
  content: string
}

const NEWS_API_BASE = 'https://l11-web-api.biligames.com'
const GAME_BASE_ID = 118241
const SHOW_POSITION = 1

const newsApiLangMap: Record<LocaleCode, NewsApiLang> = {
  'en-US': 'en',
  'ko-KR': 'ko',
  'zh-TW': 'zh',
  'zh-CN': 'cn',
}

function assertNewsApiData<T>(response: NewsApiResponse<T>): T {
  if (response.code !== 0 || !response.data) {
    throw new Error(response.message || response.msg || `News API returned code ${response.code}`)
  }

  return response.data
}

export function newsApiLang(locale: LocaleCode): NewsApiLang {
  return newsApiLangMap[locale]
}

export function newsHref(newsId: string): string {
  return `/details/?id=${encodeURIComponent(newsId)}`
}

export function newsDateParts(publishTime?: string) {
  const source = publishTime ?? ''
  return {
    primary: source.substring(0, 5),
    secondary: source.substring(5, 10),
  }
}

export function paginationItems(currentPage: number, totalPages: number): PaginationItem[] {
  const current = Math.max(1, currentPage)
  const total = Math.max(1, totalPages)
  const items: PaginationItem[] = []

  if (total <= 5) {
    for (let page = 1; page <= total; page += 1) items.push(page)
    return items
  }

  if (current <= 3) return [1, 2, 3, 4, '...', total]
  if (current >= total - 2) return [1, '...', total - 3, total - 2, total - 1, total]
  return [1, '...', current - 1, current, current + 1, '...', total]
}

export function useNewsApi() {
  const site = useSiteStore()
  const { locale } = storeToRefs(site)

  function withCommonParams(targetLocale: LocaleCode) {
    return {
      game_base_id: GAME_BASE_ID,
      show_position: SHOW_POSITION,
      lang: newsApiLang(targetLocale),
    }
  }

  async function fetchNewsPage(pageNum = 1, pageSize = 2, targetLocale = locale.value): Promise<RemoteNewsPage> {
    const response = await $fetch<NewsApiResponse<RemoteNewsPage>>('/game/news/page', {
      baseURL: NEWS_API_BASE,
      params: {
        ...withCommonParams(targetLocale),
        page_num: pageNum,
        page_size: pageSize,
      },
    })

    return assertNewsApiData(response)
  }

  async function fetchNewsDetail(newsId: string, targetLocale = locale.value): Promise<RemoteNewsDetail> {
    const response = await $fetch<NewsApiResponse<RemoteNewsDetail>>('/game/news/detail', {
      baseURL: NEWS_API_BASE,
      params: {
        ...withCommonParams(targetLocale),
        news_id: newsId,
      },
    })

    return assertNewsApiData(response)
  }

  function fallbackNewsList(targetLocale = locale.value, limit = newsItems.length): RemoteNewsItem[] {
    return newsItems.slice(0, limit).map((item) => ({
      news_id: item.id,
      title: item.title[targetLocale],
      publish_time: item.date,
    }))
  }

  function fallbackNewsPage(targetLocale = locale.value, pageNum = 1, pageSize = 2): RemoteNewsPage {
    const start = Math.max(0, (pageNum - 1) * pageSize)

    return {
      page_number: pageNum,
      page_size: pageSize,
      total_count: newsItems.length,
      list: fallbackNewsList(targetLocale).slice(start, start + pageSize),
    }
  }

  function fallbackNewsDetail(newsId: string, targetLocale = locale.value): RemoteNewsDetail | null {
    const item = newsItems.find((news) => news.id === newsId) ?? newsItems[0]
    if (!item) return null

    return {
      news_id: item.id,
      title: item.title[targetLocale],
      publish_time: item.date,
      content: '',
    }
  }

  return {
    fallbackNewsDetail,
    fallbackNewsList,
    fallbackNewsPage,
    fetchNewsDetail,
    fetchNewsPage,
    newsDateParts,
    newsHref,
    paginationItems,
  }
}
