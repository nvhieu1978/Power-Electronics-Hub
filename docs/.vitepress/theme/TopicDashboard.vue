<script setup lang="ts">
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'
import generatedData from '../generated-data.json'

const searchQuery = ref('')
const selectedTopic = ref('all')
const selectedType = ref('all')

const topics = generatedData.topics

const allArticles = computed(() => {
  return topics.flatMap((topic) =>
    topic.articles.map((article) => ({
      ...article,
      topicId: topic.id,
      topicTitle: topic.title,
      topicShort: topic.shortTitle,
      topicIcon: topic.icon,
      topicAccent: topic.accent
    }))
  )
})

const filteredArticles = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return allArticles.value.filter((item) => {
    const matchTopic = selectedTopic.value === 'all' || item.topicId === selectedTopic.value
    const matchType = selectedType.value === 'all' || item.typeKey === selectedType.value
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.topicTitle.toLowerCase().includes(q) ||
      item.headings.some((h) => h.toLowerCase().includes(q))
    return matchTopic && matchType && matchQuery
  })
})
</script>

<template>
  <div class="portal-dashboard">
    <!-- Topic Cards Overview -->
    <section class="portal-section">
      <div class="section-header">
        <h2>Chuyên Đề Kỹ Thuật</h2>
        <span class="section-count">{{ topics.length }} chuyên đề · {{ generatedData.totalArticles }} tài liệu</span>
      </div>
      <div class="topic-grid">
        <a
          v-for="topic in topics"
          :key="topic.id"
          :href="withBase(topic.link)"
          class="topic-card"
          :style="{ '--topic-accent': topic.accent }"
        >
          <div class="topic-card-top">
            <span class="topic-icon">{{ topic.icon }}</span>
            <span class="topic-badge">{{ topic.articles.length }} bài viết</span>
          </div>
          <h3>{{ topic.title }}</h3>
          <p>{{ topic.description }}</p>
          <div class="topic-card-footer">
            <span>Khám phá chuyên đề →</span>
          </div>
        </a>
      </div>
    </section>

    <!-- Interactive Explorer / Filter -->
    <section class="portal-section">
      <div class="section-header">
        <h2>Thư Viện Tài Liệu & Công Cụ</h2>
        <span class="section-count">Hiển thị {{ filteredArticles.length }} / {{ allArticles.length }}</span>
      </div>

      <div class="filter-bar">
        <input
          v-model="searchQuery"
          type="text"
          class="filter-input"
          placeholder="Lọc nhanh theo tên bài, linh kiện (CJ92340, LM317, MOSFET, Zener...)"
        />
        <select v-model="selectedTopic" class="filter-select">
          <option value="all">Tất cả chuyên đề</option>
          <option v-for="t in topics" :key="t.id" :value="t.id">
            {{ t.icon }} {{ t.shortTitle }}
          </option>
        </select>
        <select v-model="selectedType" class="filter-select">
          <option value="all">Mọi loại tài liệu</option>
          <option value="article">Phân tích kỹ thuật</option>
          <option value="interactive">Tra cứu tương tác</option>
          <option value="tool">Công cụ tính toán</option>
        </select>
      </div>

      <div v-if="filteredArticles.length === 0" class="empty-state">
        Không tìm thấy tài liệu nào khớp với bộ lọc hiện tại.
      </div>

      <div v-else class="article-grid">
        <a
          v-for="article in filteredArticles"
          :key="article.link"
          :href="withBase(article.link)"
          class="article-card"
        >
          <div class="article-card-meta">
            <span class="article-topic">{{ article.topicIcon }} {{ article.topicShort }}</span>
            <span class="article-type" :class="`type-${article.typeKey}`">{{ article.typeLabel }}</span>
          </div>
          <h3>{{ article.title }}</h3>
          <p>{{ article.description }}</p>
          <div v-if="article.headings.length" class="article-headings">
            <span v-for="h in article.headings.slice(0, 3)" :key="h" class="heading-chip">
              {{ h }}
            </span>
          </div>
          <div class="article-card-footer">
            <span>{{ article.sizeKB }} KB</span>
            <span class="read-more">Mở tài liệu →</span>
          </div>
        </a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.portal-dashboard {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 24px 64px;
}

.portal-section {
  margin-top: 40px;
}

.section-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  border-bottom: 1px solid var(--vp-c-divider);
  padding-bottom: 10px;
  margin-bottom: 20px;
}

.section-header h2 {
  margin: 0;
  border: none;
  padding: 0;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.section-count {
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.topic-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
}

.topic-card {
  display: flex;
  flex-direction: column;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  text-decoration: none;
  color: inherit;
  transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
  border-top: 3px solid var(--topic-accent, var(--vp-c-brand-1));
}

.topic-card:hover {
  transform: translateY(-2px);
  border-color: var(--topic-accent, var(--vp-c-brand-1));
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
}

.topic-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.topic-icon {
  font-size: 26px;
}

.topic-badge {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
}

.topic-card h3 {
  margin: 0 0 8px;
  font-size: 17px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.topic-card p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--vp-c-text-2);
  flex: 1;
}

.topic-card-footer {
  margin-top: 16px;
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
}

.filter-input {
  flex: 1;
  min-width: 240px;
  padding: 10px 14px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 14px;
}

.filter-input:focus,
.filter-select:focus {
  outline: none;
  border-color: var(--vp-c-brand-1);
}

.filter-select {
  padding: 10px 14px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 14px;
  cursor: pointer;
}

.article-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 16px;
}

.article-card {
  display: flex;
  flex-direction: column;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  text-decoration: none;
  color: inherit;
  transition: border-color 0.18s ease, box-shadow 0.18s ease;
}

.article-card:hover {
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 6px 20px rgba(29, 78, 216, 0.08);
}

.article-card-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}

.article-topic {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.article-type {
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 6px;
}

.article-type.type-tool {
  background: rgba(5, 150, 105, 0.12);
  color: #059669;
}

.article-type.type-interactive {
  background: rgba(217, 119, 6, 0.12);
  color: #d97706;
}

.article-type.type-article {
  background: rgba(29, 78, 216, 0.12);
  color: #1d4ed8;
}

.article-card h3 {
  margin: 0 0 8px;
  font-size: 16.5px;
  font-weight: 700;
  line-height: 1.4;
  color: var(--vp-c-text-1);
}

.article-card p {
  margin: 0 0 14px;
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--vp-c-text-2);
  flex: 1;
}

.article-headings {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 14px;
}

.heading-chip {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 4px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.article-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 12.5px;
  color: var(--vp-c-text-3);
}

.read-more {
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.empty-state {
  padding: 40px;
  text-align: center;
  border: 1px dashed var(--vp-c-divider);
  border-radius: 12px;
  color: var(--vp-c-text-2);
}
</style>
