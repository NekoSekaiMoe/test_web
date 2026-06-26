<script setup lang="ts">
const { copyCurrentUrl, facebookShareUrl, setLocale, xShareUrl } = useSiteEffects()
</script>

<template>
  <div class="l-container l-container--home">
    <SiteHeader @set-locale="setLocale" />
    <main class="l-main">
      <div class="p-index">
        <IndexHero />
        <IndexIntroduction />
        <div class="p-index__bg p-index__bg--gray" aria-hidden="true" />
        <IndexLogo />
        <IndexBand />
        <IndexCharacter />
        <div class="p-index__bg p-index__bg--grunge-navy">
          <div class="p-index__bg-layer" aria-hidden="true">
            <div class="c-deco__slash c-deco__slash--d" data-id="ns">
              <span v-for="line in 4" :key="`ns-${line}`" class="c-deco__slash-line" :class="`c-deco__slash-line--${line}`" />
            </div>
            <div class="c-deco__group c-deco__group--repeat">
              <div class="c-deco__group c-deco__group--ab">
                <div class="c-deco__group c-deco__group--a">
                  <span class="c-deco__blur c-deco__blur--pink" />
                  <span class="c-deco__blur c-deco__blur--grad-paleblue" />
                  <div class="c-deco__shadow">
                    <span class="c-deco__circle c-deco__circle--white"><span class="c-deco__circle-body" data-id="nc1" data-delay=".5" data-repeat-delay="1" /></span>
                    <span class="c-deco__diamond c-deco__diamond--white"><span class="c-deco__diamond-body" data-id="nd1" data-repeat-delay="1" /></span>
                    <span class="c-deco__star c-deco__star--line-white"><span class="c-deco__star-body" data-id="ns1" data-delay=".5" data-repeat-delay="1" /></span>
                  </div>
                </div>
                <div class="c-deco__group c-deco__group--b">
                  <span class="c-deco__blur c-deco__blur--grad-paleblue" />
                  <div class="c-deco__shadow">
                    <span class="c-deco__circle c-deco__circle--white"><span class="c-deco__circle-body" data-id="nc2" data-repeat-delay="1" /></span>
                    <span class="c-deco__diamond c-deco__diamond--double-white"><span class="c-deco__diamond-body" data-id="nd2" data-repeat-delay="1" /></span>
                  </div>
                </div>
              </div>
              <div class="c-deco__group c-deco__group--ab">
                <div class="c-deco__group c-deco__group--a">
                  <span class="c-deco__blur c-deco__blur--pink" />
                  <span class="c-deco__blur c-deco__blur--grad-paleblue" />
                  <div class="c-deco__shadow">
                    <span class="c-deco__circle c-deco__circle--white"><span class="c-deco__circle-body" data-id="nc3" data-delay=".5" data-repeat-delay="1" /></span>
                    <span class="c-deco__diamond c-deco__diamond--white"><span class="c-deco__diamond-body" data-id="nd3" data-repeat-delay="1" /></span>
                    <span class="c-deco__star c-deco__star--line-white"><span class="c-deco__star-body" data-id="ns2" data-delay=".5" data-repeat-delay="1" /></span>
                  </div>
                </div>
                <div class="c-deco__group c-deco__group--b">
                  <span class="c-deco__blur c-deco__blur--grad-paleblue" />
                  <div class="c-deco__shadow">
                    <span class="c-deco__circle c-deco__circle--white"><span class="c-deco__circle-body" data-id="nc4" data-repeat-delay="1" /></span>
                    <span class="c-deco__diamond c-deco__diamond--double-white"><span class="c-deco__diamond-body" data-id="nd4" data-repeat-delay="1" /></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <IndexMovie />
          <IndexInfo />
        </div>
        <IndexShare :x-share-url="xShareUrl" :facebook-share-url="facebookShareUrl" @copy="copyCurrentUrl" />
      </div>
    </main>
    <SiteFooter />
    <YoutubeModal />
  </div>
</template>
