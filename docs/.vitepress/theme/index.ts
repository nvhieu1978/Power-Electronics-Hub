import DefaultTheme from 'vitepress/theme'
import HtmlViewer from './HtmlViewer.vue'
import TopicDashboard from './TopicDashboard.vue'
import TopicArticleList from './TopicArticleList.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('HtmlViewer', HtmlViewer)
    app.component('TopicDashboard', TopicDashboard)
    app.component('TopicArticleList', TopicArticleList)
  }
}
