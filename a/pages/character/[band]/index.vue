<script setup lang="ts">
import '~/assets/css/character.css'

const site = useSiteStore()
const route = useRoute()
const { setLocale } = useSiteEffects({ enableIndexAnimations: false, loadYoutubeApi: false })
const {
  bandHref,
  bandTitle,
  bandWhiteLogoSrc,
  characterBands,
  characterImage,
  ct,
  findCharacterBand,
  isBandOpen,
  memberHref,
  memberName,
  navMemberImage,
  orderedMembers,
} = useCharacter()

const { data: kv } = await useAsyncData('character-band-switches', async () => {
  try {
    return await fetchCharacterKvData()
  } catch {
    return defaultCharacterKvData()
  }
}, {
  default: () => defaultCharacterKvData(),
})

const band = computed(() => findCharacterBand(route.params.band))

if (!band.value) {
  throw createError({ statusCode: 404, statusMessage: 'Character band not found' })
}

const currentBand = computed(() => band.value!)
const members = computed(() => orderedMembers(currentBand.value))

const catchText = computed(() => ({
  first: ct(`${currentBand.value.slug}.desc1`),
  second: ct(`${currentBand.value.slug}.desc2`),
}))

const introText = computed(() => ct(`${currentBand.value.slug}.intro`))
</script>

<template>
  <div class="l-container l-container--sub">
    <SiteHeader is-subpage is-character @set-locale="setLocale" />
    <main class="l-main">
      <div class="l-subpage p-character">
        <p class="l-subpage__heading p-character__heading">
          <span class="l-subpage__heading-en p-character__heading-en">{{ site.t('header.character') }}</span>
          <SvgBandStars />
        </p>

        <div class="l-subpage__body p-character__body">
          <div class="p-character__band">
            <nav class="p-character__band-nav">
              <ul>
                <li v-for="item in characterBands" :key="item.slug">
                  <a
                    v-if="isBandOpen(kv, item)"
                    :class="[item.className, { 'is-current': item.slug === currentBand.slug }]"
                    :href="bandHref(item)"
                  >
                    {{ bandTitle(item) }}
                  </a>
                  <span v-else :class="item.className">{{ bandTitle(item) }}</span>
                </li>
              </ul>
            </nav>

            <div class="p-character__band-detail" :class="currentBand.className">
              <div class="inner">
                <h1 class="logo">
                  <figure>
                    <img :src="bandWhiteLogoSrc(currentBand)" alt="">
                  </figure>
                </h1>

                <h2 class="catch">
                  <p>
                    <span v-html="catchText.first" />
                    <span v-html="catchText.second" />
                  </p>
                </h2>

                <div class="description">
                  <p v-html="introText" />
                </div>

                <div class="visual">
                  <picture class="p-index__hero-visual">
                    <source :srcset="characterImage(`i18n/sp/img_${currentBand.slug}.png`)" media="(max-width: 1024px)">
                    <img :src="characterImage(`i18n/pc/img_${currentBand.slug}.png`)" alt="">
                  </picture>
                </div>

                <nav class="member">
                  <ul>
                    <li
                      v-for="(member, displayIndex) in members"
                      :key="member.routeSlug"
                      :class="['is-middle', 'is-first', 'is-last', 'is-second', 'is-second-last'][displayIndex]"
                    >
                      <a :href="memberHref(currentBand, member)">
                        <div class="image">
                          <img :src="navMemberImage(member)" alt="">
                        </div>
                        <div class="content">
                          <p class="position">{{ member.role }}</p>
                          <p class="name" v-html="memberName(currentBand, member)" />
                        </div>
                      </a>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>

            <div class="p-character__back">
              <a href="/character/">
                All Bands
                <span class="c-circle-button c-circle-button--gray c-circle-button--left-arrow" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
    <SiteFooter is-subpage is-character />
    <YoutubeModal />
  </div>
</template>
