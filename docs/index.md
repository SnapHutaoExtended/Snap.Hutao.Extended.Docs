---
layout: home
hero:
  name: Snap Hutao Extended
  text: 文档 · Documentation
  tagline: 重定向中...  Redirecting...
---

<script setup>
import { onMounted } from 'vue'
import { useRouter, useData } from 'vitepress'

const { site } = useData()
const router = useRouter()

onMounted(() => {
  const language = navigator.language.toLowerCase()
  const lang = /^zh-(tw|hk|mo|hant)/.test(language) ? 'tw' : language.startsWith('ja') ? 'jp' : language.split('-')[0]
  const supportedLangs = ['zh', 'en', 'ru', 'id', 'jp', 'tw']
  const targetLang = supportedLangs.includes(lang) ? lang : 'zh'
  
  // 避免无限循环
  const path = window.location.pathname
  const base = site.value.base
  if (path === base || path === base + 'index' || path === base + 'index.html' || path === base.slice(0, -1)) {
    router.go(`${base}${targetLang}/`)
  }
})
</script>
