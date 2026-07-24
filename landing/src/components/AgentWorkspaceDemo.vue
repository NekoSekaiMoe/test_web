<script setup lang="ts">
import {
  Blocks,
  Bot,
  Check,
  ChevronDown,
  CircleUserRound,
  Code2,
  Database,
  FileCode2,
  GitBranch,
  LoaderCircle,
  MessageSquareText,
  MoreHorizontal,
  PanelLeft,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
} from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <div class="workspace-frame" aria-label="AgentBoster product interface preview">
    <div class="workspace-topbar">
      <div class="window-lights" aria-hidden="true">
        <span class="bg-[#ff5f57]" />
        <span class="bg-[#febc2e]" />
        <span class="bg-[#28c840]" />
      </div>
      <div class="workspace-address">
        <ShieldCheck :size="12" />
        <span>agentboster.local / chat</span>
      </div>
      <MoreHorizontal :size="16" class="text-white/35" />
    </div>

    <div class="workspace-body">
      <aside class="workspace-sidebar">
        <div class="sidebar-brand">
          <img src="/agentboster-mark.svg" alt="" class="size-7" />
          <span>AgentBoster</span>
          <PanelLeft :size="15" class="ml-auto text-white/35" />
        </div>

        <button class="new-session">
          <MessageSquareText :size="14" />
          <span>{{ t('demo.newSession') }}</span>
          <span class="ml-auto text-[9px] text-white/35">⌘ K</span>
        </button>

        <div class="sidebar-label">{{ t('demo.workspace') }}</div>
        <div class="sidebar-link is-active"><Sparkles :size="14" />{{ t('demo.conversations') }}</div>
        <div class="sidebar-link"><Blocks :size="14" />{{ t('demo.agents') }}</div>
        <div class="sidebar-link"><Database :size="14" />{{ t('demo.memory') }}</div>

        <div class="sidebar-label mt-4">{{ t('demo.recent') }}</div>
        <div class="recent-item">
          <span class="status-dot bg-blue-400" />
          <span>{{ t('demo.recentOne') }}</span>
        </div>
        <div class="recent-item">
          <span class="status-dot bg-emerald-400" />
          <span>{{ t('demo.recentTwo') }}</span>
        </div>

        <div class="sidebar-user">
          <CircleUserRound :size="19" />
          <div>
            <strong>workspace</strong>
            <span>{{ t('demo.selfHosted') }}</span>
          </div>
          <ChevronDown :size="12" class="ml-auto text-white/35" />
        </div>
      </aside>

      <main class="workspace-chat">
        <header class="chat-header">
          <div>
            <div class="chat-title"><span class="live-dot" />{{ t('demo.taskTitle') }}</div>
            <div class="chat-meta">Claude Sonnet · {{ t('demo.context') }}</div>
          </div>
          <div class="header-actions">
            <Search :size="15" />
            <GitBranch :size="15" />
          </div>
        </header>

        <div class="chat-messages">
          <div class="message-row message-row--user">
            <div class="user-bubble">{{ t('demo.userMessage') }}</div>
          </div>

          <div class="message-row">
            <div class="agent-avatar"><Bot :size="15" /></div>
            <div class="agent-message">
              <p>{{ t('demo.agentMessage') }}</p>
              <div class="tool-card">
                <div class="tool-head">
                  <div class="tool-icon"><Code2 :size="14" /></div>
                  <div>
                    <strong>delegate_to_subagent</strong>
                    <span>frontend-reviewer</span>
                  </div>
                  <div class="tool-status"><Check :size="11" />{{ t('demo.done') }}</div>
                </div>
                <div class="tool-code">
                  <span class="text-zinc-300">task</span><span class="text-white/30">:</span>
                  <span class="text-emerald-300"> "audit auth flow"</span>
                </div>
              </div>

              <div class="tool-card tool-card--running">
                <div class="tool-head">
                  <div class="tool-icon tool-icon--blue"><TerminalSquare :size="14" /></div>
                  <div>
                    <strong>local_exec</strong>
                    <span>yarn test auth</span>
                  </div>
                  <div class="tool-status tool-status--running"><LoaderCircle :size="11" />{{ t('demo.running') }}</div>
                </div>
                <div class="terminal-output">
                  <span class="text-blue-300">›</span> PASS auth/session.test.ts
                  <br />
                  <span class="text-white/35">&nbsp; 12 tests · 12 passed</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="chat-composer">
          <div class="composer-placeholder">{{ t('demo.placeholder') }}</div>
          <div class="composer-bottom">
            <span class="model-pill"><Sparkles :size="11" /> Sonnet 4 <ChevronDown :size="10" /></span>
            <button aria-label="Send"><Play :size="12" fill="currentColor" /></button>
          </div>
        </div>
      </main>

      <aside class="runtime-panel">
        <div class="runtime-title">
          <span>{{ t('demo.runtime') }}</span>
          <span class="runtime-live"><span /> LIVE</span>
        </div>
        <div class="runtime-section">
          <span class="runtime-label">{{ t('demo.workflow') }}</span>
          <div class="run-step is-done">
            <span class="step-icon"><Check :size="11" /></span>
            <div><strong>{{ t('demo.plan') }}</strong><small>0.8s</small></div>
          </div>
          <div class="run-line" />
          <div class="run-step is-done">
            <span class="step-icon"><Check :size="11" /></span>
            <div><strong>{{ t('demo.delegate') }}</strong><small>8.4s</small></div>
          </div>
          <div class="run-line is-active" />
          <div class="run-step is-running">
            <span class="step-icon"><LoaderCircle :size="11" /></span>
            <div><strong>{{ t('demo.verify') }}</strong><small>{{ t('demo.inProgress') }}</small></div>
          </div>
        </div>

        <div class="runtime-section runtime-nodes">
          <span class="runtime-label">{{ t('demo.executionNodes') }}</span>
          <div class="node-row"><span class="node-pulse bg-emerald-400" /><div><strong>agentd-01</strong><small>docker-strict</small></div><span>42ms</span></div>
          <div class="node-row"><span class="node-pulse bg-blue-400" /><div><strong>local-cli</strong><small>paired device</small></div><span>8ms</span></div>
        </div>

        <div class="runtime-section runtime-files">
          <span class="runtime-label">{{ t('demo.changedFiles') }}</span>
          <div><FileCode2 :size="13" /><span>middleware.ts</span><em>+18</em></div>
          <div><FileCode2 :size="13" /><span>auth.test.ts</span><em>+32</em></div>
        </div>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.workspace-frame {
  width: 100%;
  height: 100%;
  min-height: 570px;
  overflow: hidden;
  color: #e4e4e7;
  border: 1px solid rgb(255 255 255 / .12);
  border-radius: 14px;
  background: #161618;
  box-shadow: 0 28px 60px -28px rgb(0 0 0 / .55);
  font-family: Inter, "Noto Sans SC", sans-serif;
}

.workspace-topbar {
  height: 42px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 0 15px;
  border-bottom: 1px solid rgb(148 163 184 / .12);
  background: #202023;
}

.window-lights { display: flex; gap: 6px; }
.window-lights span { width: 8px; height: 8px; border-radius: 999px; }
.workspace-address {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 5px 16px;
  color: rgb(228 228 231 / .52);
  border: 1px solid rgb(148 163 184 / .1);
  border-radius: 7px;
  background: rgb(255 255 255 / .035);
  font-family: "Fira Code", monospace;
  font-size: 9px;
}
.workspace-topbar > :last-child { justify-self: end; }

.workspace-body {
  height: calc(100% - 42px);
  min-height: 528px;
  display: grid;
  grid-template-columns: 184px minmax(0, 1fr) 210px;
}

.workspace-sidebar {
  position: relative;
  padding: 14px 11px;
  border-right: 1px solid rgb(148 163 184 / .1);
  background: #1b1b1e;
}
.sidebar-brand { display: flex; align-items: center; gap: 8px; padding: 0 5px 14px; font-size: 12px; font-weight: 650; }
.new-session {
  width: 100%; height: 32px; display: flex; align-items: center; gap: 7px; padding: 0 10px;
  color: #e4e4e7; border: 1px solid rgb(255 255 255 / .13); border-radius: 8px;
  background: rgb(255 255 255 / .06); font-size: 10px;
}
.sidebar-label { margin: 17px 7px 6px; color: rgb(148 163 184 / .45); font-size: 8px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; }
.sidebar-link, .recent-item { display: flex; align-items: center; gap: 8px; min-height: 29px; padding: 0 8px; color: rgb(203 213 225 / .58); border-radius: 7px; font-size: 10px; }
.sidebar-link.is-active { color: #fafafa; background: rgb(255 255 255 / .08); }
.recent-item { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.status-dot { width: 5px; height: 5px; flex: 0 0 auto; border-radius: 99px; box-shadow: 0 0 7px currentColor; }
.sidebar-user { position: absolute; inset: auto 11px 11px; display: flex; align-items: center; gap: 7px; padding: 9px 8px; border-top: 1px solid rgb(148 163 184 / .08); color: rgb(203 213 225 / .55); }
.sidebar-user div { display: flex; flex-direction: column; }
.sidebar-user strong { color: #cbd5e1; font-size: 9px; font-weight: 600; }
.sidebar-user span { font-size: 7px; }

.workspace-chat { position: relative; min-width: 0; background: #161618; }
.chat-header { height: 58px; display: flex; align-items: center; justify-content: space-between; padding: 0 18px; border-bottom: 1px solid rgb(148 163 184 / .1); }
.chat-title { display: flex; align-items: center; gap: 7px; color: #e2e8f0; font-size: 11px; font-weight: 600; }
.live-dot { width: 6px; height: 6px; border-radius: 99px; background: #60a5fa; }
.chat-meta { margin: 3px 0 0 13px; color: rgb(148 163 184 / .4); font-size: 8px; }
.header-actions { display: flex; gap: 13px; color: rgb(148 163 184 / .45); }
.chat-messages { padding: 26px 26px 115px; }
.message-row { display: flex; gap: 9px; margin-bottom: 22px; }
.message-row--user { justify-content: flex-end; }
.user-bubble { max-width: 77%; padding: 10px 13px; color: #e4e4e7; border: 1px solid rgb(255 255 255 / .1); border-radius: 13px 13px 4px 13px; background: rgb(255 255 255 / .07); font-size: 10px; line-height: 1.55; }
.agent-avatar { width: 25px; height: 25px; display: flex; flex: 0 0 auto; align-items: center; justify-content: center; color: #d4d4d8; border: 1px solid rgb(255 255 255 / .12); border-radius: 8px; background: rgb(255 255 255 / .06); }
.agent-message { width: min(100%, 430px); color: rgb(226 232 240 / .72); font-size: 10px; line-height: 1.55; }
.agent-message > p { margin: 5px 0 12px; }
.tool-card { overflow: hidden; margin: 8px 0; border: 1px solid rgb(148 163 184 / .11); border-radius: 10px; background: rgb(15 23 42 / .72); }
.tool-card--running { border-color: rgb(59 130 246 / .18); }
.tool-head { display: flex; align-items: center; gap: 8px; padding: 9px 10px; }
.tool-icon { width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; color: #d4d4d8; border-radius: 6px; background: rgb(255 255 255 / .07); }
.tool-icon--blue { color: #93c5fd; background: rgb(37 99 235 / .13); }
.tool-head > div:nth-child(2) { display: flex; min-width: 0; flex-direction: column; }
.tool-head strong { color: rgb(226 232 240 / .8); font-family: "Fira Code", monospace; font-size: 8px; font-weight: 500; }
.tool-head span { color: rgb(148 163 184 / .43); font-size: 7px; }
.tool-status { display: flex; align-items: center; gap: 3px; margin-left: auto; color: #6ee7b7; font-size: 7px; text-transform: uppercase; }
.tool-status--running { color: #93c5fd; }
.tool-status--running svg { animation: none; }
.tool-code, .terminal-output { padding: 8px 11px; border-top: 1px solid rgb(148 163 184 / .08); background: rgb(2 6 23 / .38); font-family: "Fira Code", monospace; font-size: 7px; }
.terminal-output { color: rgb(226 232 240 / .62); line-height: 1.7; }
.chat-composer { position: absolute; inset: auto 18px 16px; padding: 10px 11px 8px; border: 1px solid rgb(96 165 250 / .15); border-radius: 12px; background: rgb(15 23 42 / .88); box-shadow: 0 12px 30px rgb(0 0 0 / .25); }
.composer-placeholder { color: rgb(148 163 184 / .35); font-size: 9px; }
.composer-bottom { display: flex; align-items: center; justify-content: space-between; margin-top: 12px; }
.model-pill { display: flex; align-items: center; gap: 4px; color: rgb(191 219 254 / .55); font-size: 7px; }
.composer-bottom button { width: 23px; height: 23px; display: flex; align-items: center; justify-content: center; color: white; border-radius: 7px; background: #2563eb; }

.runtime-panel { padding: 16px 14px; border-left: 1px solid rgb(148 163 184 / .1); background: #1b1b1e; }
.runtime-title { display: flex; align-items: center; justify-content: space-between; color: #cbd5e1; font-size: 9px; font-weight: 650; }
.runtime-live { display: flex; align-items: center; gap: 4px; color: #60a5fa; font-size: 6px; letter-spacing: .1em; }
.runtime-live > span { width: 5px; height: 5px; border-radius: 99px; background: #60a5fa; }
.runtime-section { margin-top: 23px; }
.runtime-label { display: block; margin-bottom: 11px; color: rgb(148 163 184 / .38); font-size: 7px; font-weight: 700; letter-spacing: .09em; text-transform: uppercase; }
.run-step { display: flex; align-items: center; gap: 8px; }
.step-icon { width: 19px; height: 19px; display: flex; flex: 0 0 auto; align-items: center; justify-content: center; border-radius: 99px; }
.run-step.is-done .step-icon { color: #6ee7b7; background: rgb(16 185 129 / .12); }
.run-step.is-running .step-icon { color: #93c5fd; background: rgb(37 99 235 / .13); }
.run-step.is-running svg { animation: none; }
.run-step div { display: flex; flex-direction: column; }
.run-step strong { color: rgb(226 232 240 / .7); font-size: 8px; font-weight: 550; }
.run-step small { color: rgb(148 163 184 / .35); font-size: 6px; }
.run-line { width: 1px; height: 16px; margin-left: 9px; background: rgb(110 231 183 / .22); }
.run-line.is-active { background: #71717a; }
.node-row { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 7px; margin: 8px 0; padding: 8px; border: 1px solid rgb(148 163 184 / .08); border-radius: 8px; background: rgb(255 255 255 / .018); }
.node-pulse { width: 5px; height: 5px; border-radius: 99px; }
.node-row div { display: flex; flex-direction: column; }
.node-row strong { color: rgb(226 232 240 / .66); font-family: "Fira Code", monospace; font-size: 7px; font-weight: 500; }
.node-row small, .node-row > span:last-child { color: rgb(148 163 184 / .3); font-size: 6px; }
.runtime-files > div { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 6px; padding: 5px 2px; color: rgb(203 213 225 / .5); font-size: 7px; }
.runtime-files em { color: #6ee7b7; font-style: normal; }

@keyframes spin { to { transform: rotate(360deg); } }
@keyframes pulse { 50% { opacity: .35; } }

@media (max-width: 920px) {
  .workspace-body { grid-template-columns: 160px minmax(0, 1fr); }
  .runtime-panel { display: none; }
}

@media (max-width: 620px) {
  .workspace-frame { min-height: 455px; border-radius: 16px; }
  .workspace-body { min-height: 413px; grid-template-columns: 1fr; }
  .workspace-sidebar { display: none; }
  .workspace-address { padding-inline: 10px; }
  .chat-messages { padding: 20px 15px 100px; }
  .chat-composer { inset-inline: 12px; bottom: 12px; }
  .tool-card:nth-of-type(3) { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  .tool-status--running svg,
  .run-step.is-running svg,
  .runtime-live > span { animation: none; }
}
</style>
