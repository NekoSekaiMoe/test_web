<script setup lang="ts">
import { Github, Heart, Languages } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import TopBar from './components/TopBar.vue'

const { locale, t } = useI18n()

const toggleLanguage = () => {
  locale.value = locale.value === 'zh' ? 'en' : 'zh'
  localStorage.setItem('agentboster-lang', locale.value)
}
</script>

<template>
  <div class="site-shell">
    <TopBar />
    <RouterView />

    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <a href="#top" class="footer-logo">
            <img src="/agentboster-mark.svg" alt="" class="footer-mark" />
            <span>AgentBoster</span>
          </a>
          <p>{{ t('footer.tagline') }}</p>
          <span class="footer-license">MIT LICENSE · PRE-1.0</span>
        </div>

        <div class="footer-links">
          <div>
            <span>{{ t('footer.product') }}</span>
            <a href="#platform">{{ t('nav.platform') }}</a>
            <a href="#workflow">{{ t('nav.workflow') }}</a>
            <a href="#security">{{ t('nav.security') }}</a>
          </div>
          <div>
            <span>{{ t('footer.resources') }}</span>
            <a href="https://github.com/NekoSekaiMoe/agentboster" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://deepwiki.com/NekoSekaiMoe/agentboster" target="_blank" rel="noopener noreferrer">DeepWiki</a>
            <a href="https://github.com/NekoSekaiMoe/agentboster/issues" target="_blank" rel="noopener noreferrer">Issues</a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© 2026 AgentBoster Contributors.</span>
        <span class="made-with"><Heart :size="12" fill="currentColor" /> {{ t('footer.openSource') }}</span>
        <div class="footer-actions">
          <button type="button" @click="toggleLanguage"><Languages :size="13" /> {{ locale === 'zh' ? 'English' : '中文' }}</button>
          <a href="https://github.com/NekoSekaiMoe/agentboster" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github :size="14" /></a>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.site-shell { min-height: 100vh; overflow-x: hidden; background: var(--background); }
.site-footer { width: min(1080px, calc(100% - 40px)); margin: 0 auto; padding: 76px 0 28px; border-top: 1px solid var(--border); }
.footer-inner { display: flex; justify-content: space-between; gap: 72px; }
.footer-brand { max-width: 350px; }
.footer-logo { display: inline-flex; align-items: center; gap: 9px; color: var(--foreground); font-size: 16px; font-weight: 700; }
.footer-mark { width: 27px; height: 27px; }
.footer-brand p { margin: 15px 0 0; color: var(--muted-foreground); font-size: 13px; line-height: 1.7; white-space: pre-line; }
.footer-license { display: inline-flex; margin-top: 17px; color: #a1a1aa; font-family: var(--font-mono); font-size: 9px; letter-spacing: .08em; }
.footer-links { display: grid; grid-template-columns: repeat(2, 120px); gap: 54px; }
.footer-links > div { display: flex; flex-direction: column; gap: 11px; }
.footer-links div > span { margin-bottom: 3px; color: #a1a1aa; font-size: 11px; font-weight: 600; }
.footer-links a { color: var(--muted-foreground); font-size: 13px; transition: color 150ms ease; }
.footer-links a:hover { color: var(--foreground); }
.footer-bottom { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 20px; margin-top: 54px; padding-top: 20px; border-top: 1px solid var(--border); color: #a1a1aa; font-size: 11px; }
.made-with { display: flex; align-items: center; gap: 6px; }
.made-with svg { color: #1d4ed8; }
.footer-actions { display: flex; justify-content: flex-end; gap: 6px; }
.footer-actions button, .footer-actions a { display: flex; align-items: center; gap: 6px; min-height: 30px; padding: 0 9px; color: #71717a; border-radius: 7px; transition: color 150ms ease, background 150ms ease; }
.footer-actions button:hover, .footer-actions a:hover { color: var(--foreground); background: var(--accent); }

@media (max-width: 640px) {
  .site-footer { width: min(100% - 28px, 1080px); padding-top: 58px; }
  .footer-inner { flex-direction: column; gap: 42px; }
  .footer-links { width: 100%; grid-template-columns: repeat(2, 1fr); gap: 30px; }
  .footer-bottom { grid-template-columns: 1fr auto; gap: 10px; }
  .made-with { display: none; }
}
</style>
