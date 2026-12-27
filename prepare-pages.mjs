import { existsSync, mkdirSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

// A desktop client opens these links directly. Serve a real 200 page even when the
// requested path has no language prefix, with ordinary links for script-free browsers.
const dist = fileURLToPath(new URL('./docs/dist/', import.meta.url))
const locales = { zh: '简体中文', tw: '繁體中文', en: 'English', id: 'Indonesia', jp: '日本語', ru: 'Русский' }
const pages = new Map()
for (const lang of Object.keys(locales)) {
  const root = join(dist, lang)
  for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.html')) continue
    const path = relative(root, join(entry.parentPath, entry.name)).split(sep).join('/')
    if (path === 'index.html') continue
    if (!/^[a-zA-Z0-9_./-]+$/.test(path)) continue
    if (!pages.has(path)) pages.set(path, [])
    pages.get(path).push(lang)
  }
}
for (const name of ['download', 'development/repositories', 'statements/tos', 'statements/privacy-notice', 'statements/bug-report', 'statements/latest']) {
  if (pages.get(name + '.html')?.length !== Object.keys(locales).length) {
    throw new Error('A required localized page is missing at ' + name)
  }
}
for (const [path, available] of pages) {
  const out = join(dist, path)
  if (existsSync(out)) throw new Error('Existing page would be overwritten at ' + path)
  mkdirSync(dirname(out), { recursive: true })
  const links = available.map(lang => '<a href="/' + lang + '/' + path + '">' + locales[lang] + '</a>')
  writeFileSync(out, [
    '<!doctype html><html><head><meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width,initial-scale=1">',
    '<meta name="robots" content="noindex"><title>Snap Hutao Extended</title>',
    '<script>(function(){',
    'var available=' + JSON.stringify(available) + ';',
    'var lang=(navigator.language || "en").toLowerCase();',
    'var target=lang.startsWith("zh") ? (/-(tw|hk|mo|hant)(-|$)/.test(lang) ? "tw" : "zh") : lang.startsWith("ja") ? "jp" : lang.split("-")[0];',
    'if(!available.includes(target))target=available.includes("en")?"en":available[0];',
    'location.replace("/"+target+"/' + path + '"+location.search+location.hash);',
    '})();</script></head><body><main><h1>Snap Hutao Extended</h1>',
    '<nav>' + links.join(' · ') + '</nav></main></body></html>',
  ].join('\n'))
}
// Omit obsolete upstream distribution files from both the artifact and the public site.
for (const path of ['_header', 'ads.txt', 'fix-icon.ps1', 'upload-abyss-data.js', 'fontlist/demo_index.html']) {
  const out = join(dist, path)
  if (existsSync(out)) unlinkSync(out)
}
// The generated index is also the landing page for readers browsing the Pages repository.
const site = 'https://docs.hutao.dakang233.com'
const sources = 'https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Docs'
writeFileSync(join(dist, 'README.md'), [
  '# 胡桃延续版 · Snap Hutao Extended',
  '',
  `这里发布[胡桃非官方延续版文档](${site}/zh/)的构建产物。请在[文档源码仓库](${sources})提交修改或[反馈文档问题](${sources}/issues)。`,
  '',
  `This repository hosts the [published documentation](${site}/en/). Send changes and corrections to the [documentation source repository](${sources}).`,
  '',
  '## 源码与仓库 · Source repositories',
  '',
  Object.entries(locales).map(([lang, label]) => `[${label}](${site}/${lang}/development/repositories)`).join(' · '),
  '',
].join('\n'))
writeFileSync(join(dist, 'CNAME'), 'docs.hutao.dakang233.com\n')
writeFileSync(join(dist, '.nojekyll'), '')
console.log('Generated ' + pages.size + ' language-neutral GitHub Pages entry points.')
