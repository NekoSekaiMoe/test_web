<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const _props = withDefaults(defineProps<{
  direction?: 'left' | 'right' | 'up'
  delay?: number
}>(), {
  direction: 'up',
  delay: 0,
})

const root = ref<HTMLElement | null>(null)
const visible = ref(false)
let observer: IntersectionObserver | undefined

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    visible.value = true
    return
  }

  observer = new IntersectionObserver((entries) => {
    if (!entries[0]?.isIntersecting) return
    visible.value = true
    observer?.disconnect()
  }, {
    threshold: 0.16,
    rootMargin: '0px 0px -8% 0px',
  })

  if (root.value) observer.observe(root.value)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div
    ref="root"
    class="scroll-reveal"
    :class="[`scroll-reveal--${props.direction}`, { 'is-visible': visible }]"
    :style="{ '--reveal-delay': `${props.delay}ms` }"
  >
    <slot />
  </div>
</template>

<style scoped>
.scroll-reveal {
  opacity: 0;
  transition:
    opacity 700ms cubic-bezier(.2, .8, .2, 1) var(--reveal-delay),
    transform 820ms cubic-bezier(.16, 1, .3, 1) var(--reveal-delay);
  will-change: opacity, transform;
}

.scroll-reveal--left { transform: translate3d(-72px, 0, 0); }
.scroll-reveal--right { transform: translate3d(72px, 0, 0); }
.scroll-reveal--up { transform: translate3d(0, 48px, 0); }

.scroll-reveal.is-visible {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

@media (max-width: 767px) {
  .scroll-reveal--left { transform: translate3d(-28px, 0, 0); }
  .scroll-reveal--right { transform: translate3d(28px, 0, 0); }
  .scroll-reveal--up { transform: translate3d(0, 28px, 0); }
  .scroll-reveal.is-visible { transform: translate3d(0, 0, 0); }
}

@media (prefers-reduced-motion: reduce) {
  .scroll-reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
</style>
