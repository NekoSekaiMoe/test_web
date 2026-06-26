<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { localeOptions } from '~/data/site'
import { useSiteStore } from '~/stores/site'

const site = useSiteStore()
const { isLangOpen, isMenuOpen, locale, socialLinks } = storeToRefs(site)
const { bangDreamOnLogo } = useSiteAssets()

const props = withDefaults(defineProps<{
  isSubpage?: boolean
  isCharacter?: boolean
}>(), {
  isSubpage: false,
  isCharacter: false,
})

const emit = defineEmits<{
  setLocale: [param: string]
}>()

const logoHref = '/'
const homeHref = '/'
const newsHref = '/news/'
const bandHref = computed(() => props.isCharacter ? '/character/' : props.isSubpage ? '/#band' : '#band')
const bandLabel = computed(() => props.isCharacter ? site.t('header.character') : site.t('header.band'))
const characterHref = computed(() => props.isSubpage ? '/#character' : '#character')

const onNavClick = () => site.closeMenu()
</script>

<template>
  <header class="l-header" :class="{ 'is-menu-open': isMenuOpen, 'is-scrolled': site.isScrolled }">
    <a v-if="isSubpage" class="l-header__logo is-subpage" :href="logoHref" @click="onNavClick">
      <img :src="bangDreamOnLogo" alt="BanG Dream! Our Notes">
    </a>

    <button class="l-header__hamburger is-home" :class="{ 'is-active': isMenuOpen }" type="button" aria-label="Menu" @click="site.toggleMenu()">
      <svg class="l-header__hamburger-shape" xmlns="http://www.w3.org/2000/svg" width="80" height="45" fill="none" viewBox="0 0 80 45" aria-hidden="true">
        <path class="top" d="M0 31L80 8V10L0 33V31Z" />
        <path class="bottom" d="M0 43L80 20V22L0 45V43Z" />
      </svg>
      <img class="l-header__hamburger-menu" src="/common/header/menu.svg" alt="">
      <img class="l-header__hamburger-close" src="/common/header/close.svg" alt="">
    </button>

    <button class="l-header__lang is-home" type="button" aria-label="Language" @click="site.toggleLang()">
      <img class="l-header__hamburger-lang" src="/common/header/lang.png" alt="">
    </button>

    <div v-if="isLangOpen" class="l-header__lang__pop">
      <p
        v-for="option in localeOptions"
        :key="option.code"
        :class="{ isActive: option.code === locale }"
        @click="emit('setLocale', option.param)"
      >
        {{ option.label }}
      </p>
    </div>

    <div class="l-header__nav" data-lenis-prevent>
      <nav class="l-header__nav-group">
        <p class="l-header__nav-label">{{ site.t('header.menu') }}</p>
        <ul class="l-header__nav-menu">
          <li class="l-header__nav-menu-item"><a :href="homeHref" @click="onNavClick">{{ site.t('header.home') }}</a></li>
          <li class="l-header__nav-menu-item"><a :href="newsHref" @click="onNavClick">{{ site.t('header.news') }}</a></li>
          <li class="l-header__nav-menu-item"><a :href="bandHref" @click="onNavClick">{{ bandLabel }}</a></li>
          <li v-if="!isCharacter" class="l-header__nav-menu-item"><a :href="characterHref" @click="onNavClick">{{ site.t('header.character') }}</a></li>
        </ul>
      </nav>

      <nav class="l-header__nav-group">
        <p class="l-header__nav-label">{{ site.t('header.officialAccount') }}</p>
        <ul class="l-header__nav-sns">
          <li v-for="link in socialLinks" :key="link.name" class="l-header__nav-sns-item">
            <a
              class="l-header__nav-sns-anchor c-sns-icon c-sns-icon--white"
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
  </header>
</template>
