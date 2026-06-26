<script setup lang="ts">
import '~/assets/css/character.css'

const site = useSiteStore()
const { setLocale } = useSiteEffects({ enableIndexAnimations: false, loadYoutubeApi: false })
const {
  bandHref,
  bandTitle,
  bandVisual,
  bandWhiteLogoSrc,
  characterBands,
  isBandOpen,
  memberListText,
} = useCharacter()

const { data: kv } = await useAsyncData('character-switches', async () => {
  try {
    return await fetchCharacterKvData()
  } catch {
    return defaultCharacterKvData()
  }
}, {
  default: () => defaultCharacterKvData(),
})

</script>

<template>
  <div class="l-container l-container--sub">
    <SiteHeader is-subpage is-character @set-locale="setLocale" />
    <main class="l-main">
      <div class="l-subpage p-character">
        <h1 class="l-subpage__heading p-character__heading">
          <span class="l-subpage__heading-en p-character__heading-en">{{ site.t('header.character') }}</span>
          <SvgBandStars />
        </h1>

        <div class="l-subpage__body p-character__body">
          <div class="p-character__band">
            <nav class="p-character__band-anchor">
              <ul>
                <li v-for="band in characterBands" :key="band.slug">
                  <a v-if="isBandOpen(kv, band)" :href="`#${band.slug}`">
                    <span class="label">{{ bandTitle(band) }}</span>
                    <span class="icon" />
                  </a>
                  <span v-else>
                    <span class="label">{{ bandTitle(band) }}</span>
                    <span class="icon" />
                  </span>
                </li>
              </ul>
            </nav>

            <ul class="p-character__band-list">
              <li
                v-for="band in characterBands"
                :id="band.slug"
                :key="band.slug"
                class="item"
                :class="{ 'coming-soon': !isBandOpen(kv, band) }"
              >
                <div class="visual">
                  <div class="inner">
                    <div class="image">
                      <img :src="bandVisual(band)" alt="">
                    </div>
                    <div class="detail">
                      <p class="logo">
                        <img :src="bandWhiteLogoSrc(band)" alt="">
                      </p>
                      <p class="name">{{ bandTitle(band) }}</p>
                      <ul class="member">
                        <li v-for="member in band.members" :key="member.routeSlug">{{ memberListText(band, member) }}</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div v-if="isBandOpen(kv, band)" class="anchor">
                  <p class="name">{{ bandTitle(band) }}</p>
                  <a class="button" :href="bandHref(band)" />
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
    <SiteFooter is-subpage is-character />
    <YoutubeModal />
  </div>
</template>
