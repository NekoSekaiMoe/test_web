<script setup lang="ts">
import { useSiteStore } from '~/stores/site'

const site = useSiteStore()
const { bangDreamOnLogo, heroReleaseText } = useSiteAssets()
</script>

<template>
  <section class="p-index__hero">
    <h1 class="p-index__hero-logo">
      <img :src="bangDreamOnLogo" alt="BanG Dream! Our Notes">
    </h1>

    <picture class="p-index__hero-visual">
      <source srcset="/img/img_hero.6fa4091e.png" media="(max-width: 1024px)">
      <img src="/img/img_hero.273f8813.png" alt="">
    </picture>

    <div class="p-index__hero-content">
      <nav class="p-index__hero-nav">
        <ul class="p-index__hero-nav-list">
          <li class="p-index__hero-nav-item"><a href="#news">{{ site.t('header.news') }}</a></li>
          <li class="p-index__hero-nav-item"><a href="#band">{{ site.t('header.band') }}</a></li>
          <li class="p-index__hero-nav-item"><a href="#character">{{ site.t('header.character') }}</a></li>
        </ul>
      </nav>

      <p class="p-index__hero-catch">
        <img
          :src="heroReleaseText"
          alt="Let our sound resonate."
        >
      </p>
    </div>
  </section>
</template>
