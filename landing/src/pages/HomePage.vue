<script setup lang="ts">
import { computed } from 'vue'
import {
  ArrowRight,
  BellRing,
  Blocks,
  Check,
  ChevronRight,
  CloudCog,
  Container,
  Database,
  Github,
  Globe2,
  LockKeyhole,
  MessageCircleMore,
  Network,
  RadioTower,
  RefreshCw,
  ServerCog,
  ShieldCheck,
  Slack,
  Sparkles,
  Split,
  TerminalSquare,
  UserCheck,
  Webhook,
  Workflow,
} from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import { useHead } from '@unhead/vue'
import HeroSection from '../components/HeroSection.vue'

const { t } = useI18n()

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: computed(() => JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'AgentBoster',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Web, Linux, macOS, Windows',
      description: t('seo.description'),
      softwareHelp: 'https://github.com/NekoSekaiMoe/agentboster',
      license: 'https://opensource.org/licenses/MIT',
    })),
  }],
})

const platformItems = [
  { key: 'web', icon: CloudCog },
  { key: 'daemon', icon: ServerCog },
  { key: 'cli', icon: TerminalSquare },
]

const workflowSteps = [
  { key: 'receive', icon: MessageCircleMore, label: '01' },
  { key: 'persist', icon: Database, label: '02' },
  { key: 'execute', icon: Workflow, label: '03' },
  { key: 'resume', icon: RefreshCw, label: '04' },
]

const securityLayers = [
  { key: 'l0', icon: LockKeyhole, label: 'L0' },
  { key: 'l1', icon: ShieldCheck, label: 'L1' },
  { key: 'l2', icon: UserCheck, label: 'L2' },
]

const surfaces = [
  { name: 'Web', icon: Globe2 },
  { name: 'CLI', icon: TerminalSquare },
  { name: 'Telegram', icon: MessageCircleMore },
  { name: 'Discord', icon: RadioTower },
  { name: 'Slack', icon: Slack },
  { name: 'Feishu', icon: Webhook },
  { name: 'Teams', icon: Network },
]

const capabilities = [
  { key: 'multiAgent', icon: Split },
  { key: 'memory', icon: Database },
  { key: 'skills', icon: Blocks },
  { key: 'sandbox', icon: Container },
  { key: 'notifications', icon: BellRing },
  { key: 'models', icon: Sparkles },
]
</script>

<template>
  <main id="top">
    <HeroSection />

    <section class="plane-strip section-shell" aria-label="AgentBoster platform layers">
      <div v-for="(item, index) in platformItems" :key="item.key" class="plane-item">
        <span class="plane-icon"><component :is="item.icon" :size="17" /></span>
        <div>
          <strong>{{ item.key === 'daemon' ? 'agentd' : item.key.toUpperCase() }}</strong>
          <small>{{ t(`landing.planes.${item.key === 'daemon' ? 'daemon' : item.key}`) }}</small>
        </div>
        <ChevronRight v-if="index < platformItems.length - 1" :size="15" class="plane-arrow" />
      </div>
    </section>

    <section id="platform" class="feature-wrap">
      <div class="feature-stage feature-stage--platform">
        <img src="/art-railway.webp" alt="" aria-hidden="true" class="feature-art" />
        <div class="feature-shade" aria-hidden="true" />
        <div class="feature-content">
          <div class="feature-heading">
            <span class="eyebrow">{{ t('landing.platform.eyebrow') }}</span>
            <h2>{{ t('landing.platform.title') }}</h2>
            <p>{{ t('landing.platform.description') }}</p>
          </div>
          <div class="proof-grid proof-grid--three">
            <article v-for="item in platformItems" :key="item.key" class="proof-item">
              <span class="proof-icon"><component :is="item.icon" :size="20" /></span>
              <div>
                <h3>{{ t(`landing.platform.items.${item.key}.title`) }}</h3>
                <p>{{ t(`landing.platform.items.${item.key}.description`) }}</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section id="workflow" class="feature-wrap">
      <div class="feature-stage feature-stage--workflow">
        <img src="/art-station.webp" alt="" aria-hidden="true" class="feature-art" />
        <div class="feature-shade" aria-hidden="true" />
        <div class="feature-content">
          <div class="feature-heading">
            <span class="eyebrow">{{ t('landing.workflow.eyebrow') }}</span>
            <h2>{{ t('landing.workflow.title') }}</h2>
            <p>{{ t('landing.workflow.description') }}</p>
          </div>
          <div class="workflow-panel">
            <div class="workflow-header">
              <span><span class="status-dot" /> run_7f24</span>
              <strong>{{ t('landing.workflow.visual.taskName') }}</strong>
            </div>
            <div class="workflow-grid">
              <div v-for="step in workflowSteps" :key="step.key" class="workflow-step">
                <span class="step-index">{{ step.label }}</span>
                <span class="step-icon"><component :is="step.icon" :size="17" /></span>
                <div>
                  <strong>{{ t(`landing.workflow.visual.steps.${step.key}.title`) }}</strong>
                  <small>{{ t(`landing.workflow.visual.steps.${step.key}.description`) }}</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="security" class="feature-wrap">
      <div class="feature-stage feature-stage--security">
        <img src="/art-cafe.webp" alt="" aria-hidden="true" class="feature-art" />
        <div class="feature-shade" aria-hidden="true" />
        <div class="feature-content">
          <div class="feature-heading">
            <span class="eyebrow">{{ t('landing.security.eyebrow') }}</span>
            <h2>{{ t('landing.security.title') }}</h2>
            <p>{{ t('landing.security.description') }}</p>
          </div>
          <div class="proof-grid proof-grid--three">
            <article v-for="layer in securityLayers" :key="layer.key" class="proof-item security-item">
              <span class="security-label">{{ layer.label }}</span>
              <span class="proof-icon"><component :is="layer.icon" :size="20" /></span>
              <div>
                <h3>{{ t(`landing.security.layers.${layer.key}.title`) }}</h3>
                <p>{{ t(`landing.security.layers.${layer.key}.description`) }}</p>
              </div>
              <Check :size="15" class="security-check" />
            </article>
          </div>
        </div>
      </div>
    </section>

    <section id="surfaces" class="surfaces-section section-shell">
      <div class="section-heading">
        <span class="eyebrow eyebrow--dark">{{ t('landing.surfaces.eyebrow') }}</span>
        <h2>{{ t('landing.surfaces.title') }}</h2>
        <p>{{ t('landing.surfaces.description') }}</p>
      </div>

      <div class="surface-rail">
        <div v-for="surface in surfaces" :key="surface.name" class="surface-node">
          <component :is="surface.icon" :size="20" />
          <span>{{ surface.name }}</span>
        </div>
      </div>

      <div class="capability-grid">
        <article v-for="capability in capabilities" :key="capability.key" class="capability-item">
          <span class="capability-icon"><component :is="capability.icon" :size="20" /></span>
          <div>
            <h3>{{ t(`landing.capabilities.${capability.key}.title`) }}</h3>
            <p>{{ t(`landing.capabilities.${capability.key}.description`) }}</p>
          </div>
        </article>
      </div>
    </section>

    <section id="get-started" class="cta-section section-shell">
      <img src="/agentboster-mark.svg" alt="" class="cta-mark" />
      <span class="eyebrow eyebrow--dark">{{ t('landing.cta.eyebrow') }}</span>
      <h2>{{ t('landing.cta.title') }}</h2>
      <p>{{ t('landing.cta.description') }}</p>
      <div class="install-command">
        <code><span>$</span> git clone https://github.com/NekoSekaiMoe/agentboster.git</code>
        <span>MIT</span>
      </div>
      <div class="cta-actions">
        <a href="https://github.com/NekoSekaiMoe/agentboster#快速部署" target="_blank" rel="noopener noreferrer" class="cta-primary">{{ t('landing.cta.primary') }} <ArrowRight :size="16" /></a>
        <a href="https://github.com/NekoSekaiMoe/agentboster" target="_blank" rel="noopener noreferrer" class="cta-secondary"><Github :size="16" /> {{ t('landing.cta.secondary') }}</a>
      </div>
      <small>{{ t('landing.cta.note') }}</small>
    </section>
  </main>
</template>

<style scoped>
.section-shell { width: min(1080px, calc(100% - 40px)); margin-inline: auto; }
.plane-strip { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; padding: 32px 0 76px; }
.plane-item { position: relative; display: flex; align-items: center; gap: 11px; min-width: 0; padding: 0 26px; }
.plane-item:first-child { padding-left: 0; }
.plane-icon { width: 37px; height: 37px; display: flex; flex: 0 0 auto; align-items: center; justify-content: center; color: #3f3f46; border: 1px solid var(--border); border-radius: 9px; background: #fff; }
.plane-item div { display: flex; min-width: 0; flex-direction: column; }
.plane-item strong { font-family: var(--font-mono); font-size: 11px; font-weight: 600; }
.plane-item small { overflow: hidden; margin-top: 2px; color: var(--muted-foreground); font-size: 11px; text-overflow: ellipsis; white-space: nowrap; }
.plane-arrow { position: absolute; top: 11px; right: 0; color: #a1a1aa; }

.feature-wrap { width: 100%; padding: 9px 20px; scroll-margin-top: 20px; }
.feature-stage { position: relative; min-height: clamp(650px, 78vh, 840px); overflow: hidden; border-radius: 24px; color: #fff; }
.feature-art { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.feature-stage--platform .feature-art { object-position: 38% bottom; }
.feature-stage--workflow .feature-art { object-position: 57% bottom; }
.feature-stage--security .feature-art { object-position: 62% bottom; }
.feature-shade { position: absolute; inset: 0; background: linear-gradient(to bottom, rgb(10 12 18 / .72), rgb(10 12 18 / .34) 58%, rgb(10 12 18 / .12)); }
.feature-content { position: relative; z-index: 1; width: min(1080px, calc(100% - 64px)); min-height: inherit; display: flex; flex-direction: column; justify-content: space-between; margin: 0 auto; padding: 56px 0 62px; }
.feature-heading { max-width: 660px; }
.eyebrow { color: rgb(255 255 255 / .66); font-family: var(--font-mono); font-size: 10px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; }
.feature-heading h2, .section-heading h2, .cta-section h2 { margin: 17px 0 0; font-family: var(--font-serif); font-size: clamp(2.5rem, 5vw, 4.7rem); font-weight: 500; letter-spacing: -.035em; line-height: 1.05; white-space: pre-line; }
.feature-heading > p { max-width: 620px; margin: 19px 0 0; color: rgb(255 255 255 / .78); font-size: 15px; line-height: 1.75; white-space: pre-line; }
.proof-grid { display: grid; gap: 14px; }
.proof-grid--three { grid-template-columns: repeat(3, 1fr); }
.proof-item { position: relative; min-height: 150px; display: flex; align-items: flex-start; gap: 14px; padding: 20px; border: 1px solid rgb(255 255 255 / .17); border-radius: 14px; background: rgb(20 20 24 / .42); backdrop-filter: blur(10px); }
.proof-icon { width: 38px; height: 38px; display: flex; flex: 0 0 auto; align-items: center; justify-content: center; border-radius: 9px; background: rgb(255 255 255 / .1); }
.proof-item h3 { margin: 2px 0 0; font-size: 14px; font-weight: 600; }
.proof-item p { margin: 7px 0 0; color: rgb(255 255 255 / .65); font-size: 12px; line-height: 1.6; }

.workflow-panel { padding: 20px; border: 1px solid rgb(255 255 255 / .17); border-radius: 14px; background: rgb(20 20 24 / .48); backdrop-filter: blur(10px); }
.workflow-header { display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 0 2px 15px; border-bottom: 1px solid rgb(255 255 255 / .14); }
.workflow-header > span { display: flex; align-items: center; gap: 7px; color: rgb(255 255 255 / .62); font-family: var(--font-mono); font-size: 10px; }
.workflow-header strong { font-size: 13px; font-weight: 500; }
.status-dot { width: 6px; height: 6px; border-radius: 50%; background: #86efac; }
.workflow-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0; padding-top: 18px; }
.workflow-step { position: relative; display: grid; grid-template-columns: auto 34px 1fr; align-items: start; gap: 9px; padding: 0 15px; border-right: 1px solid rgb(255 255 255 / .13); }
.workflow-step:first-child { padding-left: 0; }
.workflow-step:last-child { padding-right: 0; border-right: 0; }
.step-index { padding-top: 9px; color: rgb(255 255 255 / .38); font-family: var(--font-mono); font-size: 8px; }
.step-icon { width: 34px; height: 34px; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: rgb(255 255 255 / .1); }
.workflow-step div { display: flex; min-width: 0; flex-direction: column; padding-top: 2px; }
.workflow-step strong { font-size: 11px; font-weight: 600; }
.workflow-step small { margin-top: 5px; color: rgb(255 255 255 / .58); font-size: 9px; line-height: 1.45; }
.security-item { display: grid; grid-template-columns: auto auto 1fr auto; }
.security-label { padding-top: 12px; color: rgb(255 255 255 / .48); font-family: var(--font-mono); font-size: 9px; }
.security-check { margin-top: 11px; color: #86efac; }

.surfaces-section { padding: 130px 0 125px; }
.section-heading { max-width: 760px; margin: 0 auto; text-align: center; }
.eyebrow--dark { color: #71717a; }
.section-heading h2, .cta-section h2 { color: var(--foreground); }
.section-heading > p, .cta-section > p { max-width: 620px; margin: 21px auto 0; color: var(--muted-foreground); font-size: 15px; line-height: 1.75; white-space: pre-line; }
.surface-rail { display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; margin-top: 58px; }
.surface-node { min-height: 88px; display: flex; align-items: center; justify-content: center; flex-direction: column; gap: 10px; color: #52525b; border: 1px solid var(--border); border-radius: 11px; background: #fff; }
.surface-node span { font-size: 11px; font-weight: 600; }
.capability-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; margin-top: 86px; border-top: 1px solid var(--border); border-left: 1px solid var(--border); }
.capability-item { min-height: 205px; display: flex; align-items: flex-start; gap: 15px; padding: 30px; border-right: 1px solid var(--border); border-bottom: 1px solid var(--border); }
.capability-icon { width: 39px; height: 39px; display: flex; flex: 0 0 auto; align-items: center; justify-content: center; color: #3f3f46; border: 1px solid var(--border); border-radius: 9px; background: #fff; }
.capability-item h3 { margin: 4px 0 0; font-size: 14px; font-weight: 650; }
.capability-item p { margin: 9px 0 0; color: var(--muted-foreground); font-size: 12px; line-height: 1.65; }

.cta-section { display: flex; align-items: center; flex-direction: column; padding: 115px 20px 135px; text-align: center; }
.cta-mark { width: 54px; height: 54px; margin-bottom: 20px; }
.cta-section h2 { max-width: 780px; }
.install-command { width: min(100%, 650px); display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-top: 31px; padding: 14px 16px; border: 1px solid var(--border); border-radius: 9px; background: #fff; text-align: left; }
.install-command code { overflow: hidden; color: #52525b; font-family: var(--font-mono); font-size: 11px; text-overflow: ellipsis; white-space: nowrap; }
.install-command code span { color: #1d4ed8; }
.install-command > span { color: #71717a; font-family: var(--font-mono); font-size: 9px; }
.cta-actions { display: flex; gap: 10px; margin-top: 22px; }
.cta-actions a { min-height: 46px; display: flex; align-items: center; justify-content: center; gap: 7px; padding: 0 19px; border-radius: 999px; font-size: 13px; font-weight: 600; transition: transform 150ms ease, background 150ms ease; }
.cta-actions a:hover { transform: translateY(-1px); }
.cta-primary { color: #fff; background: #18181b; }
.cta-primary:hover { background: #27272a; }
.cta-secondary { border: 1px solid var(--border); background: #fff; }
.cta-secondary:hover { background: var(--accent); }
.cta-section > small { margin-top: 18px; color: #a1a1aa; font-size: 10px; }

@media (max-width: 900px) {
  .proof-grid--three { grid-template-columns: 1fr; }
  .proof-item { min-height: 0; }
  .workflow-grid { grid-template-columns: repeat(2, 1fr); gap: 18px 0; }
  .workflow-step:nth-child(2) { border-right: 0; }
  .surface-rail { grid-template-columns: repeat(4, 1fr); }
  .capability-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 640px) {
  .section-shell { width: min(100% - 28px, 1080px); }
  .plane-strip { grid-template-columns: 1fr; gap: 13px; padding: 28px 0 52px; }
  .plane-item, .plane-item:first-child { padding: 0; }
  .plane-arrow { display: none; }
  .feature-wrap { padding: 7px 14px; }
  .feature-stage { min-height: 780px; border-radius: 18px; }
  .feature-content { width: calc(100% - 36px); padding: 37px 0 30px; }
  .feature-heading h2, .section-heading h2, .cta-section h2 { font-size: clamp(2.35rem, 12vw, 3.25rem); }
  .feature-heading > p, .section-heading > p, .cta-section > p { font-size: 14px; }
  .proof-grid { gap: 9px; }
  .proof-item { padding: 15px; }
  .workflow-panel { padding: 15px; }
  .workflow-header { align-items: flex-start; flex-direction: column; gap: 7px; }
  .workflow-grid { grid-template-columns: 1fr; gap: 0; }
  .workflow-step, .workflow-step:first-child, .workflow-step:last-child { padding: 12px 0; border-right: 0; border-bottom: 1px solid rgb(255 255 255 / .12); }
  .workflow-step:last-child { border-bottom: 0; }
  .surfaces-section { padding: 92px 0 84px; }
  .surface-rail { grid-template-columns: repeat(2, 1fr); margin-top: 42px; }
  .surface-node:last-child { grid-column: 1 / -1; }
  .capability-grid { grid-template-columns: 1fr; margin-top: 60px; }
  .capability-item { min-height: 0; padding: 23px; }
  .cta-section { padding: 90px 14px 105px; }
  .cta-actions { width: 100%; flex-direction: column; }
  .install-command { padding: 12px; }
}
</style>
