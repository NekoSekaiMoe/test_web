<script setup lang="ts">
import { ArrowRight, Github } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import { useHead, useSeoMeta } from '@unhead/vue'
import sunsetBg from '../assets/sunset.webp'
import AgentWorkspaceDemo from './AgentWorkspaceDemo.vue'

const { locale, t } = useI18n()

useSeoMeta({
  title: () => t('seo.title'),
  description: () => t('seo.description'),
  ogTitle: () => t('seo.title'),
  ogDescription: () => t('seo.description'),
  ogType: 'website',
  twitterCard: 'summary',
})

useHead({ htmlAttrs: { lang: () => locale.value } })
</script>

<template>
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-scene">
      <img :src="sunsetBg" alt="" aria-hidden="true" class="hero-image" />
      <div class="hero-scrim" aria-hidden="true" />
      <div class="hero-bottom-fade" aria-hidden="true" />

      <div class="hero-copy">
        <span class="hero-kicker">OPEN SOURCE · SELF-HOSTED · MIT</span>
        <h1 id="hero-title">AgentBoster</h1>
        <p class="hero-lede">{{ t('landing.hero.accent') }}<br />{{ t('landing.hero.description') }}</p>
        <div class="hero-actions">
          <a href="#get-started" class="hero-button hero-button--primary">{{ t('landing.hero.primary') }} <ArrowRight :size="17" /></a>
          <a href="https://github.com/NekoSekaiMoe/agentboster" target="_blank" rel="noopener noreferrer" class="hero-button hero-button--secondary"><Github :size="17" /> {{ t('landing.hero.secondary') }}</a>
        </div>
        <div class="hero-trust">
          <span>{{ t('landing.hero.trustOne') }}</span>
          <span>{{ t('landing.hero.trustTwo') }}</span>
          <span>{{ t('landing.hero.trustThree') }}</span>
        </div>
      </div>
    </div>

    <div class="hero-showcase">
      <AgentWorkspaceDemo />
    </div>
  </section>
</template>

<style scoped>
.hero { position: relative; }
.hero-scene { position: relative; height: min(80vh, 820px); min-height: 650px; overflow: hidden; }
.hero-image { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; filter: saturate(.74) brightness(.92); }
.hero-scrim { position: absolute; inset: 0; background: linear-gradient(to bottom, rgb(12 20 40 / .36), rgb(12 20 40 / .06) 46%, rgb(12 20 40 / .22)); }
.hero-bottom-fade { position: absolute; inset: auto 0 0; height: 170px; background: linear-gradient(transparent, var(--background)); }
.hero-copy { position: relative; z-index: 1; width: min(900px, calc(100% - 40px)); height: 100%; display: flex; align-items: center; flex-direction: column; padding-top: 168px; color: #fff; text-align: center; }
.hero-kicker { color: rgb(255 255 255 / .82); font-family: var(--font-mono); font-size: 10px; letter-spacing: .13em; }
.hero-copy h1 { margin: 22px 0 0; font-family: var(--font-serif); font-size: clamp(4rem, 9vw, 7.2rem); font-weight: 500; letter-spacing: -.055em; line-height: 1; text-shadow: 0 2px 18px rgb(0 0 0 / .16); }
.hero-lede { max-width: 680px; margin-top: 24px; color: rgb(255 255 255 / .9); font-size: clamp(1rem, 1.8vw, 1.25rem); line-height: 1.7; white-space: pre-line; text-shadow: 0 1px 10px rgb(0 0 0 / .16); }
.hero-actions { display: flex; align-items: center; gap: 11px; margin-top: 31px; }
.hero-button { min-height: 50px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 0 24px; border-radius: 999px; font-size: 14px; font-weight: 600; transition: transform 150ms ease, background 150ms ease; }
.hero-button:hover { transform: translateY(-1px); }
.hero-button--primary { color: #18181b; background: #fff; }
.hero-button--primary:hover { background: #f4f4f5; }
.hero-button--secondary { color: #fff; border: 1px solid rgb(255 255 255 / .42); background: rgb(255 255 255 / .1); backdrop-filter: blur(8px); }
.hero-button--secondary:hover { background: rgb(255 255 255 / .18); }
.hero-trust { display: flex; align-items: center; gap: 17px; margin-top: 21px; color: rgb(255 255 255 / .67); font-size: 11px; }
.hero-trust span + span::before { content: ''; width: 3px; height: 3px; display: inline-block; margin: 0 14px 2px 0; border-radius: 50%; background: rgb(255 255 255 / .7); }
.hero-showcase { position: relative; z-index: 2; width: min(1130px, calc(100% - 40px)); aspect-ratio: 16 / 9; margin: -76px auto 0; }

@media (max-width: 640px) {
  .hero-scene { height: 700px; min-height: 0; }
  .hero-copy { width: min(100% - 28px, 900px); padding-top: 132px; }
  .hero-copy h1 { font-size: clamp(3.2rem, 16vw, 5rem); }
  .hero-lede { font-size: 15px; }
  .hero-actions { width: 100%; flex-direction: column; }
  .hero-button { width: min(100%, 285px); }
  .hero-trust { flex-wrap: wrap; justify-content: center; gap: 7px 11px; max-width: 315px; font-size: 10px; }
  .hero-trust span + span::before { margin-right: 8px; }
  .hero-showcase { width: calc(100% - 28px); aspect-ratio: 4 / 3; margin-top: -34px; }
}
</style>
