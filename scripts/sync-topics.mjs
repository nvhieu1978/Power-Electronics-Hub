import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = process.cwd();
const PUBLIC_TOPICS_DIR = path.join(ROOT_DIR, 'docs', 'public', 'topics');
const DOCS_TOPICS_DIR = path.join(ROOT_DIR, 'docs', 'topics');
const GENERATED_DATA_PATH = path.join(ROOT_DIR, 'docs', '.vitepress', 'generated-data.json');

/**
 * Metadata mặc định cho các chuyên đề chuẩn.
 * Người dùng có thể thêm file topic.json vào từng thư mục chuyên đề để tùy chỉnh mà không cần sửa script này.
 */
const DEFAULT_TOPIC_META = {
  '01-linear-power': {
    title: 'Nguồn Tuyến Tính & AC/DC',
    shortTitle: 'Nguồn tuyến tính',
    description: 'Biến áp sắt từ 50/60Hz, mạch chỉnh lưu, lọc tụ và các tầng ổn áp tuyến tính (Zener, 78xx/79xx, LM317, LDO).',
    icon: '⚡',
    accent: '#1D4ED8'
  },
  '02-smps-buck': {
    title: 'Nguồn Xung & Chuyển Mạch (SMPS)',
    shortTitle: 'Nguồn xung SMPS',
    description: 'Bộ biến đổi DC-DC (Buck, Boost, Buck-Boost, Flyback), thiết kế cuộn cảm, vòng hồi tiếp và tính toán linh kiện.',
    icon: '🔌',
    accent: '#0284C7'
  },
  '03-power-semi': {
    title: 'Bán Dẫn & Linh Kiện Công Suất',
    shortTitle: 'Bán dẫn công suất',
    description: 'Vật lý bán dẫn, MOSFET, IGBT, SiC/GaN, vùng làm việc an toàn (SOA), đóng gói, tản nhiệt và độ tin cậy.',
    icon: '🔬',
    accent: '#D97706'
  },
  '04-calc-tools': {
    title: 'Công Cụ Tính Toán & Tra Cứu',
    shortTitle: 'Công cụ tính toán',
    description: 'Các bảng tính tương tác, công cụ chọn linh kiện, tính toán tản nhiệt và mô phỏng thông số mạch.',
    icon: '🧮',
    accent: '#059669'
  }
};

function decodeHtmlEntities(str = '') {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function slugify(str) {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'tai-lieu';
}

function formatFolderTitle(folderName) {
  const cleaned = folderName.replace(/^\d+[-_]?/, '');
  return cleaned
    .split(/[-_]/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function extractHtmlInfo(htmlContent, fallbackFilename) {
  // Title
  const titleMatch = htmlContent.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const rawTitle = titleMatch ? decodeHtmlEntities(titleMatch[1]) : fallbackFilename.replace(/\.html?$/i, '');

  // Meta description
  const descMatch =
    htmlContent.match(/<meta\s+name=["']description["']\s+content=["']([\s\S]*?)["'][^>]*>/i) ||
    htmlContent.match(/<meta\s+content=["']([\s\S]*?)["']\s+name=["']description["'][^>]*>/i);
  let description = descMatch ? decodeHtmlEntities(descMatch[1]) : '';

  // Artifact type
  const typeMatch =
    htmlContent.match(/<meta\s+name=["']artifact-type["']\s+content=["']([\s\S]*?)["'][^>]*>/i) ||
    htmlContent.match(/<meta\s+content=["']([\s\S]*?)["']\s+name=["']artifact-type["'][^>]*>/i);
  const artifactType = typeMatch ? typeMatch[1].trim().toLowerCase() : 'document';

  // Strip scripts, styles, svg to extract headings & searchable text
  const bodyMatch = htmlContent.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const bodyRaw = bodyMatch ? bodyMatch[1] : htmlContent;
  const cleanedBody = bodyRaw
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ');

  // Extract headings h1..h3
  const headings = [];
  const headingRegex = /<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/gi;
  let hMatch;
  while ((hMatch = headingRegex.exec(cleanedBody)) !== null && headings.length < 25) {
    const text = decodeHtmlEntities(hMatch[1].replace(/<[^>]+>/g, ' '));
    if (text && text.length > 2 && !headings.includes(text)) {
      headings.push(text);
    }
  }

  // Extract plain text excerpt for search indexing
  const plainText = decodeHtmlEntities(cleanedBody.replace(/<[^>]+>/g, ' '));
  if (!description) {
    const firstP = cleanedBody.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
    if (firstP) {
      description = decodeHtmlEntities(firstP[1].replace(/<[^>]+>/g, ' ')).slice(0, 180);
    } else {
      description = plainText.slice(0, 180);
    }
    if (description.length >= 180) description += '...';
  }

  // Limit indexed text to keep markdown build fast while covering technical keywords
  const searchCorpus = plainText.slice(0, 6000);

  return {
    title: rawTitle,
    description,
    artifactType,
    headings,
    searchCorpus
  };
}

function getTypeLabel(artifactType, filename) {
  if (artifactType === 'tool' || /công_cụ|cong_cu|calc|tool/i.test(filename)) {
    return { key: 'tool', label: 'Công cụ tính toán' };
  }
  if (artifactType === 'narrative' || /cổng_tra_cứu|tra_cuu/i.test(filename)) {
    return { key: 'interactive', label: 'Tra cứu tương tác' };
  }
  return { key: 'article', label: 'Phân tích kỹ thuật' };
}

function escapeYaml(str) {
  return `"${String(str).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
}

function syncTopics() {
  if (!fs.existsSync(PUBLIC_TOPICS_DIR)) {
    fs.mkdirSync(PUBLIC_TOPICS_DIR, { recursive: true });
  }

  // Clean docs/topics to reflect exact state of docs/public/topics
  if (fs.existsSync(DOCS_TOPICS_DIR)) {
    fs.rmSync(DOCS_TOPICS_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(DOCS_TOPICS_DIR, { recursive: true });

  const topicFolders = fs
    .readdirSync(PUBLIC_TOPICS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort((a, b) => a.localeCompare(b, 'vi'));

  const topicsData = [];
  const sidebarItems = [];

  for (const folder of topicFolders) {
    const publicFolderPath = path.join(PUBLIC_TOPICS_DIR, folder);
    const docsFolderPath = path.join(DOCS_TOPICS_DIR, folder);
    fs.mkdirSync(docsFolderPath, { recursive: true });

    // Optional custom topic.json inside folder
    let customMeta = {};
    const topicJsonPath = path.join(publicFolderPath, 'topic.json');
    if (fs.existsSync(topicJsonPath)) {
      try {
        customMeta = JSON.parse(fs.readFileSync(topicJsonPath, 'utf-8'));
      } catch (err) {
        console.warn(`[sync-topics] Lỗi đọc ${topicJsonPath}:`, err.message);
      }
    }

    const defaultMeta = DEFAULT_TOPIC_META[folder] || {};
    const topicMeta = {
      id: folder,
      title: customMeta.title || defaultMeta.title || formatFolderTitle(folder),
      shortTitle: customMeta.shortTitle || defaultMeta.shortTitle || formatFolderTitle(folder),
      description: customMeta.description || defaultMeta.description || `Tài liệu và công cụ thuộc chuyên đề ${formatFolderTitle(folder)}.`,
      icon: customMeta.icon || defaultMeta.icon || '📘',
      accent: customMeta.accent || defaultMeta.accent || '#1D4ED8'
    };

    const htmlFiles = fs
      .readdirSync(publicFolderPath, { withFileTypes: true })
      .filter((f) => f.isFile() && /\.html?$/i.test(f.name))
      .map((f) => f.name)
      .sort((a, b) => a.localeCompare(b, 'vi'));

    const articles = [];
    const usedSlugs = new Set();

    for (const filename of htmlFiles) {
      const filePath = path.join(publicFolderPath, filename);
      const stat = fs.statSync(filePath);
      const htmlContent = fs.readFileSync(filePath, 'utf-8');
      const info = extractHtmlInfo(htmlContent, filename);
      const typeInfo = getTypeLabel(info.artifactType, filename);

      let slug = slugify(info.title);
      if (slug === 'index') slug = 'tai-lieu';
      let uniqueSlug = slug;
      let counter = 2;
      while (usedSlugs.has(uniqueSlug)) {
        uniqueSlug = `${slug}-${counter++}`;
      }
      usedSlugs.add(uniqueSlug);

      const publicUrl = `/topics/${folder}/${encodeURIComponent(filename)}`;
      const docRoute = `/topics/${folder}/${uniqueSlug}`;
      const sizeKB = Math.max(1, Math.round(stat.size / 1024));

      // Generate Markdown wrapper for each HTML file
      const mdContent = `---
title: ${escapeYaml(info.title)}
description: ${escapeYaml(info.description)}
layout: doc
aside: false
pageClass: html-viewer-page
---

<HtmlViewer
  src=${escapeYaml(publicUrl)}
  title=${escapeYaml(info.title)}
  topic=${escapeYaml(topicMeta.title)}
  topicLink=${escapeYaml(`/topics/${folder}/`)}
  typeLabel=${escapeYaml(typeInfo.label)}
  typeKey=${escapeYaml(typeInfo.key)}
  filename=${escapeYaml(filename)}
  :sizeKB="${sizeKB}"
/>

<!-- Nội dung phục vụ tìm kiếm toàn văn (Minisearch) -->
<div class="sr-only-search-index" aria-hidden="true">

## ${info.title}

${info.description}

${info.headings.map((h) => `### ${h}`).join('\n')}

${info.searchCorpus}

</div>
`;

      fs.writeFileSync(path.join(docsFolderPath, `${uniqueSlug}.md`), mdContent, 'utf-8');

      articles.push({
        title: info.title,
        description: info.description,
        link: docRoute,
        publicUrl,
        filename,
        sizeKB,
        typeKey: typeInfo.key,
        typeLabel: typeInfo.label,
        headings: info.headings.slice(0, 6),
        updatedAt: stat.mtime.toISOString().slice(0, 10)
      });
    }

    // Generate topic overview index.md
    const topicIndexMd = `---
title: ${escapeYaml(topicMeta.title)}
description: ${escapeYaml(topicMeta.description)}
layout: doc
aside: false
---

# ${topicMeta.icon} ${topicMeta.title}

${topicMeta.description}

<TopicArticleList topicId=${escapeYaml(folder)} />
`;
    fs.writeFileSync(path.join(docsFolderPath, 'index.md'), topicIndexMd, 'utf-8');

    topicsData.push({
      ...topicMeta,
      link: `/topics/${folder}/`,
      articles
    });

    sidebarItems.push({
      text: `${topicMeta.icon} ${topicMeta.shortTitle}`,
      collapsed: false,
      items: [
        { text: 'Tổng quan chuyên đề', link: `/topics/${folder}/` },
        ...articles.map((a) => ({
          text: a.title,
          link: a.link
        }))
      ]
    });
  }

  const generatedData = {
    generatedAt: new Date().toISOString(),
    totalArticles: topicsData.reduce((sum, t) => sum + t.articles.length, 0),
    topics: topicsData,
    sidebar: sidebarItems
  };

  fs.mkdirSync(path.dirname(GENERATED_DATA_PATH), { recursive: true });
  fs.writeFileSync(GENERATED_DATA_PATH, JSON.stringify(generatedData, null, 2), 'utf-8');

  console.log(
    `[sync-topics] Đã đồng bộ ${topicsData.length} chuyên đề và ${generatedData.totalArticles} tài liệu HTML.`
  );
}

syncTopics();
