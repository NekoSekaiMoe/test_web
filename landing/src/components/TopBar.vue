<script setup lang="ts">
import { computed, ref } from 'vue'
import { onClickOutside } from '@vueuse/core'
import { ChevronDown, Check, Github, Languages, Menu, X } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n()
const langOpen = ref(false)
const mobileOpen = ref(false)
const langMenu = ref<HTMLElement | null>(null)
const currentLanguage = computed(() => locale.value === 'zh' ? 'ZH' : 'EN')

onClickOutside(langMenu, () => {
  langOpen.value = false
})

const selectLanguage = (language: 'zh' | 'en') => {
  locale.value = language
  localStorage.setItem('agentboster-lang', language)
  langOpen.value = false
}

const closeMobile = () => {
  mobileOpen.value = false
}
</script>

<template>
  <header class="topbar">
    <div class="topbar-inner">
      <a href="#top" class="brand" aria-label="AgentBoster home">
        <img src="/agentboster-mark.svg" alt="" class="brand-mark" />
        <span>AgentBoster</span>
      </a>

      <nav class="desktop-nav" aria-label="Primary navigation">
        <a href="#platform">{{ t('nav.platform') }}</a>
        <a href="#workflow">{{ t('nav.workflow') }}</a>
        <a href="#security">{{ t('nav.security') }}</a>
        <a href="#surfaces">{{ t('nav.surfaces') }}</a>
      </nav>

      <div class="topbar-actions">
        <div ref="langMenu" class="language-wrap">
          <button class="language-button" type="button" :aria-expanded="langOpen" aria-label="Select language" @click="langOpen = !langOpen">
            <Languages :size="15" />
            <span>{{ currentLanguage }}</span>
            <ChevronDown :size="11" :class="{ 'rotate-180': langOpen }" />
          </button>
          <Transition name="menu-fade">
            <div v-if="langOpen" class="language-menu">
              <button type="button" @click="selectLanguage('zh')"><span>中文</span><Check v-if="locale === 'zh'" :size="14" /></button>
              <button type="button" @click="selectLanguage('en')"><span>English</span><Check v-if="locale === 'en'" :size="14" /></button>
            </div>
          </Transition>
        </div>

        <a href="https://github.com/NekoSekaiMoe/agentboster" target="_blank" rel="noopener noreferrer" class="github-button">
          <Github :size="16" />
          <span>{{ t('nav.github') }}</span>
        </a>
        <button class="mobile-menu-button" type="button" :aria-expanded="mobileOpen" aria-label="Toggle navigation" @click="mobileOpen = !mobileOpen">
          <X v-if="mobileOpen" :size="19" />
          <Menu v-else :size="19" />
        </button>
      </div>
    </div>

    <Transition name="mobile-menu">
      <nav v-if="mobileOpen" class="mobile-nav" aria-label="Mobile navigation">
        <a href="#platform" @click="closeMobile">{{ t('nav.platform') }}</a>
        <a href="#workflow" @click="closeMobile">{{ t('nav.workflow') }}</a>
        <a href="#security" @click="closeMobile">{{ t('nav.security') }}</a>
        <a href="#surfaces" @click="closeMobile">{{ t('nav.surfaces') }}</a>
      </nav>
    </Transition>
  </header>
</template>

<style scoped>
.topbar { position: absolute; inset: 0 0 auto; z-index: 60; display: flex; justify-content: center; color: #fff; }
.topbar-inner { width: min(1080px, calc(100% - 40px)); height: 70px; display: flex; align-items: center; justify-content: space-between; }
.brand { display: flex; align-items: center; gap: 9px; font-size: 16px; font-weight: 700; letter-spacing: -.02em; }
.brand-mark { width: 28px; height: 28px; }
.desktop-nav { position: absolute; left: 50%; display: flex; align-items: center; gap: 3px; transform: translateX(-50%); }
.desktop-nav a, .language-button, .mobile-menu-button { min-height: 34px; display: flex; align-items: center; justify-content: center; border-radius: 7px; color: rgb(255 255 255 / .86); transition: color 150ms ease, background 150ms ease; }
.desktop-nav a { padding: 7px 11px; font-size: 13px; font-weight: 500; }
.desktop-nav a:hover, .language-button:hover, .mobile-menu-button:hover { color: #fff; background: rgb(255 255 255 / .13); }
.topbar-actions { display: flex; align-items: center; gap: 7px; }
.language-wrap { position: relative; }
.language-button { gap: 5px; padding: 0 8px; font-family: var(--font-mono); font-size: 10px; }
.language-button svg:last-child { transition: transform 150ms ease; }
.language-menu { position: absolute; top: calc(100% + 7px); right: 0; width: 132px; padding: 5px; border: 1px solid rgb(255 255 255 / .15); border-radius: 10px; background: rgb(20 20 24 / .94); box-shadow: 0 12px 32px rgb(0 0 0 / .22); backdrop-filter: blur(12px); }
.language-menu button { width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 8px 9px; color: rgb(255 255 255 / .72); border-radius: 6px; font-size: 12px; text-align: left; }
.language-menu button:hover { color: #fff; background: rgb(255 255 255 / .1); }
.github-button { min-height: 36px; display: flex; align-items: center; gap: 7px; padding: 0 13px; color: #18181b; border-radius: 999px; background: #fff; font-size: 12px; font-weight: 600; transition: background 150ms ease, transform 150ms ease; }
.github-button:hover { background: #f4f4f5; transform: translateY(-1px); }
.mobile-menu-button { display: none; width: 36px; }
.mobile-nav { width: min(100% - 28px, 1080px); display: none; flex-direction: column; gap: 3px; padding: 9px 0 14px; border-top: 1px solid rgb(255 255 255 / .18); }
.mobile-nav a { padding: 10px; color: rgb(255 255 255 / .84); border-radius: 7px; font-size: 13px; }
.mobile-nav a:hover { background: rgb(255 255 255 / .1); }
.menu-fade-enter-active, .menu-fade-leave-active, .mobile-menu-enter-active, .mobile-menu-leave-active { transition: opacity 150ms ease, transform 150ms ease; }
.menu-fade-enter-from, .menu-fade-leave-to { opacity: 0; transform: translateY(-4px); }
.mobile-menu-enter-from, .mobile-menu-leave-to { opacity: 0; transform: translateY(-7px); }

@media (max-width: 780px) {
  .topbar-inner { width: min(100% - 28px, 1080px); height: 62px; }
  .desktop-nav { display: none; }
  .mobile-menu-button, .mobile-nav { display: flex; }
  .github-button span { display: none; }
  .github-button { width: 36px; padding: 0; justify-content: center; }
}
</style>
