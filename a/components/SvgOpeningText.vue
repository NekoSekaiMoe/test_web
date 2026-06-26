<script setup lang="ts">
import { useSiteStore } from '~/stores/site'

const props = defineProps<{
  part: 'top' | 'bottom'
}>()

const site = useSiteStore()
</script>

<template>
  <svg
    v-if="props.part === 'top'"
    width="788"
    height="129"
    viewBox="0 0 788 129"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="BanG Dream!"
  >
    <text
      class="svg-elem-1"
      x="0"
      y="100"
      fill="#F4F4F4"
      stroke="#F4F4F4"
      stroke-width="1"
      font-family="Josefin Sans, sans-serif"
      font-size="112"
      font-weight="400"
    >BanG Dream!</text>
  </svg>

  <svg
    v-else
    class="text"
    width="761"
    height="148"
    viewBox="0 0 761 148"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <g v-if="site.locale === 'zh-CN'">
      <text class="svg-elem-8" transform="matrix(6.47161 0 0 6.39692 -575.883 -229.61)" stroke="#f4f4f4" font-size="24" y="56.31265" x="100" stroke-width="1" fill="#f4f4f4">全</text>
      <text class="svg-elem-9" transform="matrix(6.47161 0 0 6.39692 -575.883 -229.61)" stroke="#f4f4f4" font-size="24" y="56.31265" x="125" stroke-width="1" fill="#f4f4f4">新</text>
      <text class="svg-elem-10" transform="matrix(6.47161 0 0 6.39692 -575.883 -229.61)" stroke="#f4f4f4" font-size="24" y="56.31265" x="150" stroke-width="1" fill="#f4f4f4">游</text>
      <text class="svg-elem-11" transform="matrix(6.47161 0 0 6.39692 -575.883 -229.61)" stroke="#f4f4f4" font-size="24" y="56.31265" x="175" stroke-width="1" fill="#f4f4f4">戏</text>
    </g>
    <g v-else-if="site.locale === 'zh-TW'">
      <text class="svg-elem-8" transform="matrix(6.47161 0 0 6.39692 -575.883 -229.61)" stroke="#f4f4f4" font-size="24" y="56.31265" x="100" stroke-width="1" fill="#f4f4f4">全</text>
      <text class="svg-elem-9" transform="matrix(6.47161 0 0 6.39692 -575.883 -229.61)" stroke="#f4f4f4" font-size="24" y="56.31265" x="125" stroke-width="1" fill="#f4f4f4">新</text>
      <text class="svg-elem-10" transform="matrix(6.47161 0 0 6.39692 -575.883 -229.61)" stroke="#f4f4f4" font-size="24" y="56.31265" x="150" stroke-width="1" fill="#f4f4f4">遊</text>
      <text class="svg-elem-11" transform="matrix(6.47161 0 0 6.39692 -575.883 -229.61)" stroke="#f4f4f4" font-size="24" y="56.31265" x="175" stroke-width="1" fill="#f4f4f4">戲</text>
    </g>
    <g v-else-if="site.locale === 'ko-KR'">
      <text class="svg-elem-8" transform="matrix(6.47161 0 0 6.39692 -575.883 -229.61)" stroke="#f4f4f4" font-size="20" y="56.31265" x="100" stroke-width="1" fill="#f4f4f4">신</text>
      <text class="svg-elem-9" transform="matrix(6.47161 0 0 6.39692 -575.883 -229.61)" stroke="#f4f4f4" font-size="20" y="56.31265" x="120" stroke-width="1" fill="#f4f4f4">작</text>
      <text class="svg-elem-10" transform="matrix(6.47161 0 0 6.39692 -575.883 -229.61)" stroke="#f4f4f4" font-size="20" y="56.31265" x="150" stroke-width="1" fill="#f4f4f4">게</text>
      <text class="svg-elem-11" transform="matrix(6.47161 0 0 6.39692 -575.883 -229.61)" stroke="#f4f4f4" font-size="20" y="56.31265" x="170" stroke-width="1" fill="#f4f4f4">임</text>
    </g>
    <text
      v-else
      class="svg-elem-1"
      x="0"
      y="116"
      fill="#F4F4F4"
      stroke="#F4F4F4"
      stroke-width="1"
      font-family="Josefin Sans, sans-serif"
      font-size="128"
      font-weight="400"
    >New Game!</text>
  </svg>
</template>
