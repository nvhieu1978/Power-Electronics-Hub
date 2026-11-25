<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import generatedData from '../generated-data.json'

const props = defineProps<{
  topicId: string
}>()

const articles = computed(() => {
  const topic = generatedData.topics.find((t) => t.id === props.topicId)
  return topic ? topic.articles : []
})
</script>

<template>
  <div class="topic-article-list">
    <div v-if="articles.length === 0" class="empty-topic">
      Chưa có tài liệu HTML nào trong chuyên đề này. Hãy thêm file <code>.html</code> vào thư mục
      <code>docs/public/topics/{{ topicId }}/</code> và chạy <code>npm run sync</code>.
    </div>

    <div v-else class="list-grid">
      <a v-for="item in articles" :key="item.link" :href="withBase(item.link)" class="list-card">
        <div class="list-card-header">
          <span class="list-badge" :class="`type-${item.typeKey}`">{{ item.typeLabel }}</span>
          <span class="list-size">{{ item.sizeKB }} KB · {{ item.updatedAt }}</span>
        </div>
        <h3>{{ item.title }}</h3>
        <p>{{ item.description }}</p>
        <div v-if="item.headings.length" class="list-toc">
          <div class="toc-label">Nội dung chính:</div>
          <ul>
            <li v-for="h in item.headings.slice(0, 4)" :key="h">{{ h }}</li>
          </ul>
        </div>
        <div class="list-footer">Mở tài liệu →</div>
      </a>
    </div>
  </div>
</template>

<style scoped>
.topic-article-list {
  margin-top: 24px;
}

.empty-topic {
  padding: 32px;
  border: 1px dashed var(--vp-c-divider);
  border-radius: 10px;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg-soft);
}

.list-grid {
  display: grid;
  gap: 16px;
}

.list-card {
  display: block;
  padding: 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  text-decoration: none;
  color: inherit;
  transition: border-color 0.15s ease, transform 0.15s ease;
}

.list-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-1px);
}

.list-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.list-badge {
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 6px;
}

.list-badge.type-tool {
  background: rgba(5, 150, 105, 0.12);
  color: #059669;
}

.list-badge.type-interactive {
  background: rgba(217, 119, 6, 0.12);
  color: #d97706;
}

.list-badge.type-article {
  background: rgba(29, 78, 216, 0.12);
  color: #1d4ed8;
}

.list-size {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.list-card h3 {
  margin: 0 0 8px;
  font-size: 18px;
  color: var(--vp-c-text-1);
}

.list-card p {
  margin: 0 0 12px;
  font-size: 14px;
  color: var(--vp-c-text-2);
  line-height: 1.55;
}

.list-toc {
  font-size: 13px;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg);
  padding: 10px 14px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  margin-bottom: 12px;
}

.toc-label {
  font-weight: 600;
  margin-bottom: 4px;
  color: var(--vp-c-text-1);
}

.list-toc ul {
  margin: 0;
  padding-left: 18px;
}

.list-footer {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}
</style>
