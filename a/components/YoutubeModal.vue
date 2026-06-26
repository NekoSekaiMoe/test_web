<script setup lang="ts">
import gsap from 'gsap'
import { storeToRefs } from 'pinia'
import { useSiteStore } from '~/stores/site'

const site = useSiteStore()
const { youtubeVideoId } = storeToRefs(site)
const modalRef = ref<HTMLElement | null>(null)
const overlayRef = ref<HTMLButtonElement | null>(null)
const closeButtonRef = ref<HTMLButtonElement | null>(null)
const visibleVideoId = ref<string | null>(null)

let stopVideoWatch: (() => void) | null = null

const embedUrl = computed(() => visibleVideoId.value && /^[a-zA-Z0-9_-]{11}$/.test(visibleVideoId.value)
  ? `https://www.youtube.com/embed/${encodeURIComponent(visibleVideoId.value)}?rel=0&autoplay=1`
  : '')

function openModal(videoId: string) {
  const modal = modalRef.value
  if (!modal) return

  visibleVideoId.value = videoId
  nextTick(() => {
    gsap.killTweensOf(modal)
    gsap.to(modal, {
      display: 'block',
      opacity: 1,
      duration: 0.3,
      ease: 'power1.out',
    })
    closeButtonRef.value?.focus()
  })
}

function closeModal() {
  const modal = modalRef.value
  if (!modal) {
    visibleVideoId.value = null
    return
  }

  gsap.killTweensOf(modal)
  gsap.set([closeButtonRef.value, overlayRef.value].filter(Boolean), { pointerEvents: 'none' })
  gsap.to(modal, {
    display: 'none',
    opacity: 0,
    duration: 0.3,
    ease: 'power1.out',
    onComplete: () => {
      visibleVideoId.value = null
      gsap.set([closeButtonRef.value, overlayRef.value].filter(Boolean), { pointerEvents: 'all' })
    },
  })
}

onMounted(() => {
  const modal = modalRef.value
  if (modal) {
    gsap.set(modal, { display: 'none', opacity: 0 })
  }

  stopVideoWatch = watch(youtubeVideoId, (videoId) => {
    if (videoId) {
      openModal(videoId)
    } else if (visibleVideoId.value) {
      closeModal()
    }
  }, { flush: 'post', immediate: true })
})

onBeforeUnmount(() => {
  stopVideoWatch?.()
  stopVideoWatch = null
  if (modalRef.value) {
    gsap.killTweensOf(modalRef.value)
  }
})
</script>

<template>
  <div ref="modalRef" class="c-youtube-modal" role="dialog" aria-modal="true">
    <button ref="overlayRef" class="c-youtube-modal__overlay" type="button" aria-label="Close" @click="site.closeYoutube()" />
    <div class="c-youtube-modal__content c-youtube-modal__content">
      <div v-if="embedUrl" class="c-youtube-modal__video">
        <iframe
          :src="embedUrl"
          title="YouTube video player"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          sandbox="allow-scripts allow-same-origin allow-presentation"
          allowfullscreen
        />
      </div>
      <button ref="closeButtonRef" class="c-youtube-modal__close" type="button" aria-label="Close" @click="site.closeYoutube()">
        <svg class="c-youtube-modal__close-shape" width="80" height="45" fill="none" viewBox="0 0 80 45" aria-hidden="true">
          <path class="top" d="M0 31L80 8V10L0 33V31Z" />
          <path class="bottom" d="M0 43L80 20V22L0 45V43Z" />
        </svg>
        <img class="c-youtube-modal__close-label" src="/common/header/close.svg" alt="">
      </button>
    </div>
  </div>
</template>
