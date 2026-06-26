<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useSiteStore } from '~/stores/site'

const site = useSiteStore()
const { locale, socialLinks } = storeToRefs(site)
const { footerLogo } = useSiteAssets()

const props = withDefaults(defineProps<{
  isSubpage?: boolean
  isCharacter?: boolean
}>(), {
  isSubpage: false,
  isCharacter: false,
})

const logoHref = '/'
const homeHref = '/'
const newsHref = '/news/'
const bandHref = computed(() => props.isCharacter ? '/character/' : props.isSubpage ? '/#band' : '#band')
const bandLabel = computed(() => props.isCharacter ? site.t('header.character') : site.t('header.band'))
const characterHref = computed(() => props.isSubpage ? '/#character' : '#character')

const bilibiliLang = computed(() => ({
  'en-US': 'en',
  'ko-KR': 'ko',
  'zh-TW': 'zh',
  'zh-CN': 'cn',
})[locale.value])

const agreementHref = computed(() => locale.value === 'zh-TW'
  ? 'https://www.ariel.com.tw/tos/'
  : `https://www.biligames.com/agreement/?lang=${bilibiliLang.value}`)

const privacyHref = computed(() => locale.value === 'zh-TW'
  ? 'https://www.ariel.com.tw/ariel-privacy-policy/'
  : `https://www.biligames.com/privacy/?lang=${bilibiliLang.value}`)
</script>

<template>
  <footer class="l-footer">
    <div class="l-footer__inner">
      <div class="l-footer__content">
        <div class="l-footer__content-inner">
          <div class="l-footer__content-top">
            <div class="l-footer__logo">
              <a :href="logoHref">
                <img :src="footerLogo" alt="BanG Dream!">
              </a>
              <SvgBandStars />
            </div>

            <div class="l-footer__nav">
              <nav class="l-footer__nav-group">
                <p class="l-footer__nav-label">{{ site.t('header.menu') }}</p>
                <ul class="l-footer__nav-menu">
                  <li class="l-footer__nav-menu-item"><a :href="homeHref">{{ site.t('header.home') }}</a></li>
                  <li class="l-footer__nav-menu-item"><a :href="newsHref">{{ site.t('header.news') }}</a></li>
                  <li class="l-footer__nav-menu-item"><a :href="bandHref">{{ bandLabel }}</a></li>
                  <li v-if="!isCharacter" class="l-footer__nav-menu-item"><a :href="characterHref">{{ site.t('header.character') }}</a></li>
                </ul>
              </nav>

              <nav class="l-footer__nav-group">
                <p class="l-footer__nav-label">{{ site.t('header.officialAccount') }}</p>
                <ul class="l-footer__nav-sns">
                  <li v-for="link in socialLinks" :key="link.name" class="l-footer__nav-sns-item">
                    <a
                      class="l-footer__nav-sns-anchor c-sns-icon c-sns-icon--white"
                      :class="`c-sns-icon--${link.name}`"
                      :href="link.url"
                      target="_blank"
                      rel="noopener"
                      :aria-label="link.title"
                    />
                  </li>
                </ul>
              </nav>
            </div>
          </div>

          <div class="l-footer__content-bottom">
            <div v-if="locale === 'zh-TW'" class="l-footer__copyright-logo-item-year">
              <img class="l-footer__copyright-logo-item-year-img" src="/common/footer/old.png" alt="">
              <p class="l-footer__copyright-logo-item-year-text">
                <span>※本遊戲內容涉性(僅部分角色穿著凸顯性特徵服飾) ，依遊戲軟體分級管理辦法分類為輔導12級，十二歲以上之人始得使用。</span><br>
                <span>※本遊戲為免費遊戲，但遊戲內另提供購買虛擬遊戲幣、物品等付費服務，請依個人興趣及能力進行適度消費。</span><br>
                <span>※請注意遊戲時間，避免沉迷，長時間進行遊戲，容易影響作息，宜適度休息及運動。</span><br>
                <span>※本遊戲由艾瑞爾網路股份有限公司代理，如有疑問，請以本遊戲客服管道聯繫。</span>
              </p>
            </div>

            <nav class="l-footer__link">
              <ul class="l-footer__link-list">
                <li class="l-footer__link-item">
                  <a class="l-footer__link-anchor" :href="agreementHref" target="_blank" rel="noopener">{{ site.t('footer.user-agreement') }}</a>
                </li>
                <li class="l-footer__link-item">
                  <a class="l-footer__link-anchor" :href="privacyHref" target="_blank" rel="noopener">{{ site.t('footer.privacy') }}</a>
                </li>
              </ul>
            </nav>

            <div class="l-footer__notes">
              <p class="l-footer__notes-reprint">{{ site.t('footer.desc') }}</p>
            </div>

            <div class="l-footer__copyright">
              <ul class="l-footer__copyright-logo">
                <li class="l-footer__copyright-logo-item">
                  <a class="l-footer__copyright-logo-anchor bang-dream" href="https://bang-dream.com/" target="_blank" rel="noopener">
                    <img src="/common/footer/logo_bang-dream.png" alt="BanG Dream!">
                  </a>
                </li>
                <li class="l-footer__copyright-logo-item">
                  <a class="l-footer__copyright-logo-anchor fromtokyo" href="https://www.fromtyo.jp/" target="_blank" rel="noopener">
                    <img src="/common/footer/logo_fromtokyo.png" alt="from tokyo">
                  </a>
                </li>
                <li class="l-footer__copyright-logo-item">
                  <a class="l-footer__copyright-logo-anchor bushimo" href="https://game.bushiroad.com/" target="_blank" rel="noopener">
                    <img src="/common/footer/logo_bushimo.png" alt="Bushimo">
                  </a>
                </li>
                <li class="l-footer__copyright-logo-item bili">
                  <img src="/common/footer/bili.svg" alt="bilibili">
                </li>
              </ul>
              <p class="l-footer__copyright-text">©BDP ©FTK ©BUSHI ©BHK</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
