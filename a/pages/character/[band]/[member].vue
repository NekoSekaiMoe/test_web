<script setup lang="ts">
import '~/assets/css/character.css'

const site = useSiteStore()
const route = useRoute()
const { copyCurrentUrl, setLocale } = useSiteEffects({ enableIndexAnimations: false, loadYoutubeApi: false })
const {
  bandHref,
  bandLogoSrc,
  bandTitle,
  characterBands,
  characterImage,
  ct,
  descriptionValue,
  findCharacterBand,
  findCharacterMember,
  isBandOpen,
  localMemberVisual,
  memberCv,
  memberHref,
  memberName,
  navMemberImage,
  orderedMembers,
  profileKey,
  profileRows,
  remoteMemberVisual,
} = useCharacter()

const { data: kv } = await useAsyncData('character-detail-kv', async () => {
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
const member = computed(() => findCharacterMember(currentBand.value, route.params.member))

if (!member.value) {
  throw createError({ statusCode: 404, statusMessage: 'Character member not found' })
}

const currentMember = computed(() => member.value!)
const activeVisualIndex = ref(0)
const profile = computed(() => kv.value?.profiles[profileKey(currentBand.value, currentMember.value)] ?? [])
const description = computed(() => descriptionValue(profile.value))
const rows = computed(() => profileRows(profile.value))
const navMembers = computed(() => orderedMembers(currentBand.value))
const shareText = computed(() => `${currentBand.value.slug} ${currentMember.value.role}${memberName(currentBand.value, currentMember.value).replace(/<[^>]*>/g, '')}\n${import.meta.client ? window.location.href : 'https://bdon.biligames.com/character/'}`)
const xShareUrl = computed(() => `https://x.com/intent/tweet?text=${encodeURIComponent(shareText.value)}`)
const showLocalizedEn = computed(() => site.locale !== 'en-US')
const visualImages = computed(() => [
  localMemberVisual(currentMember.value),
  remoteMemberVisual(kv.value, currentMember.value),
])

watch(() => currentMember.value.routeSlug, () => {
  activeVisualIndex.value = 0
})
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
          <div class="p-character__detail">
            <div class="band">
              <p class="logo">
                <img :src="bandLogoSrc(currentBand)" alt="">
              </p>
              <nav class="member">
                <ul>
                  <li
                    v-for="(item, index) in navMembers"
                    :key="item.routeSlug"
                    :class="['is-middle', 'is-first', 'is-last', 'is-second', 'is-second-last'][index]"
                  >
                    <a
                      :class="{ 'is-current': item.routeSlug === currentMember.routeSlug }"
                      :href="memberHref(currentBand, item)"
                    >
                      <img :src="navMemberImage(item)" alt="">
                    </a>
                  </li>
                </ul>
              </nav>
            </div>

            <div class="detail" :class="[currentBand.className, currentMember.routeSlug]">
              <div class="marquee">
                <div class="marquee-text" />
              </div>

              <div class="frame">
                <div class="tag">
                  <img :src="characterImage(`common/index/img_character_tag_${currentBand.bandKey}.svg`)" alt="">
                </div>

                <div class="visual">
                  <div class="swiper">
                    <ul class="swiper-wrapper">
                      <li
                        v-for="(visual, index) in visualImages"
                        :key="visual"
                        class="swiper-slide"
                        :class="{ 'is-active': activeVisualIndex === index }"
                        :aria-hidden="activeVisualIndex !== index"
                      >
                        <img :src="visual" alt="">
                      </li>
                    </ul>
                  </div>
                  <div class="swiper-nav">
                    <p>Visual</p>
                    <div class="swiper-pagination">
                      <button
                        v-for="(_, index) in visualImages"
                        :key="index"
                        type="button"
                        class="swiper-pagination-bullet"
                        :class="{ 'swiper-pagination-bullet-active': activeVisualIndex === index }"
                        @click="activeVisualIndex = index"
                      >
                        {{ String(index + 1).padStart(2, '0') }}
                      </button>
                    </div>
                  </div>
                </div>

                <div class="content">
                  <p v-if="showLocalizedEn" class="en">
                    <span class="role">{{ currentMember.role }}</span>
                    {{ currentMember.en }}
                  </p>

                  <h1 class="ja">
                    <span class="position">{{ currentMember.role }}</span>
                    <span class="name" v-html="memberName(currentBand, currentMember)" />
                  </h1>

                  <p v-if="memberCv(currentBand, currentMember)" class="cv">
                    <span>CV.</span>
                    {{ memberCv(currentBand, currentMember) }}
                  </p>

                  <div v-if="description" class="description">
                    <p v-html="description" />
                  </div>

                  <dl v-if="rows.length" class="profile">
                    <template v-for="row in rows" :key="row.label">
                      <dt>{{ row.label }}</dt>
                      <dd v-html="row.value" />
                    </template>
                  </dl>
                </div>
              </div>
            </div>

            <div class="share">
              <p>{{ ct('info-title.shareCharacter') }}</p>
              <ul>
                <li>
                  <a :href="xShareUrl" target="_blank" rel="noopener">
                    <span class="c-oval-button c-oval-button--navy c-oval-button--x">
                      <span class="c-oval-button__icon" />
                    </span>
                  </a>
                </li>
                <li>
                  <button class="js-url" type="button" @click="copyCurrentUrl">
                    <span class="c-oval-button c-oval-button--navy c-oval-button--link">
                      <span class="c-oval-button__icon" />
                    </span>
                  </button>
                </li>
              </ul>
            </div>

            <nav class="nav">
              <ul>
                <li v-for="item in characterBands" :key="item.slug">
                  <a v-if="isBandOpen(kv, item)" :class="item.className" :href="bandHref(item)">
                    <img :src="bandLogoSrc(item)" alt="">
                  </a>
                  <span v-else :class="item.className">
                    <img :src="bandLogoSrc(item)" alt="">
                  </span>
                </li>
              </ul>
            </nav>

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
