import { defineConfig } from 'vitepress'
import fs from 'node:fs'
import path from 'node:path'

const generatedPath = path.resolve(__dirname, './generated-data.json')
const generatedData = fs.existsSync(generatedPath)
  ? JSON.parse(fs.readFileSync(generatedPath, 'utf-8'))
  : { topics: [], sidebar: [] }

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/Power-Electronics-Hub/' : '/',
  lang: 'vi-VN',
  title: 'Power Electronics Hub',
  description: 'Cổng tra cứu tài liệu kỹ thuật và công cụ tính toán Điện tử Công suất',
  cleanUrls: true,
  lastUpdated: true,

  themeConfig: {
    siteTitle: 'Power Electronics Hub',
    nav: [
      { text: 'Trang chủ', link: '/' },
      {
        text: 'Chuyên đề',
        items: generatedData.topics.map((t: any) => ({
          text: `${t.icon} ${t.shortTitle}`,
          link: t.link
        }))
      }
    ],

    sidebar: generatedData.sidebar,

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Tìm kiếm tài liệu...',
            buttonAriaLabel: 'Tìm kiếm tài liệu'
          },
          modal: {
            noResultsText: 'Không tìm thấy kết quả phù hợp',
            resetButtonTitle: 'Xóa từ khóa',
            footer: {
              selectText: 'chọn',
              navigateText: 'di chuyển',
              closeText: 'đóng'
            }
          }
        }
      }
    },

    outline: {
      label: 'Mục lục'
    },

    docFooter: {
      prev: 'Bài trước',
      next: 'Bài tiếp theo'
    },

    lastUpdated: {
      text: 'Cập nhật lần cuối'
    },

    returnToTopLabel: 'Lên đầu trang',
    sidebarMenuLabel: 'Danh mục chuyên đề',
    darkModeSwitchLabel: 'Giao diện Sáng/Tối',

    footer: {
      message: 'Hệ thống tài liệu kỹ thuật & công cụ tính toán Điện tử Công suất',
      copyright: 'Power Electronics Hub'
    }
  }
})
