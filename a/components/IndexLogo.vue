<script setup lang="ts">
const { bangDreamOnLogo } = useSiteAssets()
</script>

<template>
  <div class="p-index__logo">
    <div class="p-index__logo-bg">
      <span class="c-deco__circle c-deco__circle--line-blue"><span class="c-deco__circle-body" data-id="lc1" data-repeat-delay="1" /></span>
      <span class="c-deco__circle c-deco__circle--blue"><span class="c-deco__circle-body" data-id="lc2" data-delay=".5" data-repeat-delay="1" /></span>
      <span class="c-deco__diamond c-deco__diamond--pink"><span class="c-deco__diamond-body" data-id="ld1" data-repeat-delay="1" /></span>
      <span class="c-deco__diamond c-deco__diamond--line-grad-pink"><span class="c-deco__diamond-body" data-id="ld2" data-delay=".5" data-repeat-delay="1" /></span>
      <span class="c-deco__diamond c-deco__diamond--grad-paleblue"><span class="c-deco__diamond-body" data-id="ld3" data-repeat-delay="1" /></span>
    </div>
    <p class="p-index__logo-image">
      <img :src="bangDreamOnLogo" alt="BanG Dream! Our Notes">
    </p>
  </div>
</template>
