<script setup lang="ts">
import { useSiteStore } from '~/stores/site'

defineProps<{
  xShareUrl: string
  facebookShareUrl: string
}>()

const emit = defineEmits<{
  copy: []
}>()

const site = useSiteStore()
const { asset } = useSiteAssets()

const isChineseLocale = computed(() => site.locale === 'zh-TW' || site.locale === 'zh-CN')
</script>

<template>
  <section class="p-index__share">
    <div class="p-index__share-bg">
      <span class="circle-text"><img src="/common/index/txt_share_circle.svg" alt=""></span>
      <span class="c-deco__diamond c-deco__diamond--pink"><span class="c-deco__diamond-body" data-id="sd1" data-repeat-delay="1" /></span>
      <span class="c-deco__diamond c-deco__diamond--line-grad-pink"><span class="c-deco__diamond-body" data-id="sd2" data-delay=".5" data-repeat-delay="1" /></span>
      <span class="c-deco__diamond c-deco__diamond--line-pink"><span class="c-deco__diamond-body" data-id="sd3" data-repeat-delay="1" /></span>
    </div>

    <div class="p-index__share-content">
      <p class="p-index__share-catch">
        <picture>
          <source :srcset="asset('i18n/sp/index/txt_share_catch.png')" media="(max-width: 1024px)">
          <img :src="asset('i18n/pc/index/txt_share_catch.png')" alt="Share" style="scale: 1.3">
        </picture>
      </p>

      <div class="p-index__share-nav">
        <p class="p-index__share-nav-label">
          <span>{{ site.t('other.hot') }}</span>
          {{ site.t('other.share') }}
        </p>
        <ul class="p-index__share-nav-list">
          <li v-if="isChineseLocale">
            <a :href="facebookShareUrl" target="_blank" rel="noopener" aria-label="Facebook">
              <span class="c-oval-button c-oval-button--grad c-oval-button--fb">
                <span class="c-oval-button__icon" />
              </span>
            </a>
          </li>
          <li v-else>
            <a :href="xShareUrl" target="_blank" rel="noopener" aria-label="X">
              <span class="c-oval-button c-oval-button--grad c-oval-button--x">
                <span class="c-oval-button__icon" />
              </span>
            </a>
          </li>
          <li>
            <button class="js-url" type="button" data-url="https://bdon.biligames.com/" aria-label="Copy URL" @click="emit('copy')">
              <span class="c-oval-button c-oval-button--grad c-oval-button--link">
                <span class="c-oval-button__icon" />
              </span>
            </button>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
