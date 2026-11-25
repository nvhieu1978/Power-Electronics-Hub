<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps<{
  src: string
  title: string
  topic: string
  topicLink: string
  typeLabel: string
  typeKey: string
  filename: string
  sizeKB: number
}>()

const isFullscreen = ref(false)
const isLoading = ref(true)
const iframeHeight = ref(820)
const iframeRef = ref<HTMLIFrameElement | null>(null)

function onIframeLoad() {
  isLoading.value = false
  adjustHeight()
}

function adjustHeight() {
  try {
    const doc = iframeRef.value?.contentDocument || iframeRef.value?.contentWindow?.document
    if (doc && doc.body) {
      const h = Math.max(doc.documentElement.scrollHeight, doc.body.scrollHeight, 760)
      iframeHeight.value = h + 32
    }
  } catch {
    // Fallback if cross-origin
    iframeHeight.value = 880
  }
}

function toggleFullscreen() {
  isFullscreen.value = !isFullscreen.value
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && isFullscreen.value) {
    isFullscreen.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="html-viewer-shell" :class="{ 'is-fullscreen': isFullscreen }">
    <!-- Toolbar -->
    <div class="viewer-toolbar">
      <div class="viewer-meta">
        <a :href="withBase(topicLink)" class="viewer-topic-badge">{{ topic }}</a>
        <span class="viewer-type-badge" :class="`type-${typeKey}`">{{ typeLabel }}</span>
        <span class="viewer-title" :title="title">{{ title }}</span>
      </div>
      <div class="viewer-actions">
        <span class="viewer-size">{{ sizeKB }} KB</span>
        <button
          type="button"
          class="viewer-btn"
          @click="toggleFullscreen"
          :title="isFullscreen ? 'Thu nhỏ (Esc)' : 'Phóng to toàn màn hình'"
        >
          <span v-if="isFullscreen">⤢ Thu nhỏ</span>
          <span v-else>⛶ Toàn màn hình</span>
        </button>
        <a :href="withBase(src)" target="_blank" rel="noopener" class="viewer-btn viewer-btn-primary">
          ↗ Mở tab mới
        </a>
        <a :href="withBase(src)" :download="filename" class="viewer-btn">
          ↓ Tải HTML
        </a>
      </div>
    </div>

    <!-- Frame Container -->
    <div class="viewer-frame-wrap">
      <div v-if="isLoading" class="viewer-loading">
        <div class="viewer-spinner"></div>
        <span>Đang tải tài liệu tương tác...</span>
      </div>
      <iframe
        ref="iframeRef"
        :src="withBase(src)"
        class="viewer-iframe"
        :style="isFullscreen ? {} : { minHeight: `${iframeHeight}px` }"
        @load="onIframeLoad"
        title="Nội dung tài liệu HTML"
      ></iframe>
    </div>
  </div>
</template>

<style scoped>
.html-viewer-shell {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  overflow: hidden;
  background: var(--vp-c-bg);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
}

.html-viewer-shell.is-fullscreen {
  position: fixed;
  inset: 0;
  z-index: 9999;
  border-radius: 0;
  border: none;
  height: 100vh;
  width: 100vw;
}

.viewer-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 16px;
  background: var(--vp-c-bg-soft);
  border-bottom: 1px solid var(--vp-c-divider);
}

.viewer-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  min-width: 0;
}

.viewer-topic-badge {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  padding: 2px 10px;
  border-radius: 999px;
  text-decoration: none;
  white-space: nowrap;
}

.viewer-topic-badge:hover {
  text-decoration: underline;
}

.viewer-type-badge {
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 6px;
  white-space: nowrap;
}

.viewer-type-badge.type-tool {
  background: rgba(5, 150, 105, 0.12);
  color: #059669;
}

.viewer-type-badge.type-interactive {
  background: rgba(217, 119, 6, 0.12);
  color: #d97706;
}

.viewer-type-badge.type-article {
  background: rgba(29, 78, 216, 0.12);
  color: #1d4ed8;
}

.viewer-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 420px;
}

.viewer-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.viewer-size {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  color: var(--vp-c-text-3);
  margin-right: 4px;
}

.viewer-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px 10px;
  font-size: 12px;
  font-weight: 500;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  cursor: pointer;
  text-decoration: none;
  transition: all 0.15s ease;
}

.viewer-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.viewer-btn-primary {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #fff;
}

.viewer-btn-primary:hover {
  background: var(--vp-c-brand-2);
  color: #fff;
}

.viewer-frame-wrap {
  position: relative;
  flex: 1;
  background: #ffffff;
}

.viewer-loading {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 14px;
  z-index: 2;
}

.viewer-spinner {
  width: 28px;
  height: 28px;
  border: 3px solid var(--vp-c-divider);
  border-top-color: var(--vp-c-brand-1);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.viewer-iframe {
  width: 100%;
  height: 100%;
  border: none;
  display: block;
}

.html-viewer-shell.is-fullscreen .viewer-frame-wrap {
  height: calc(100vh - 49px);
}

.html-viewer-shell.is-fullscreen .viewer-iframe {
  height: 100%;
}
</style>
