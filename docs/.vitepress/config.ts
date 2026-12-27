import { defineConfig } from 'vitepress'
import tailwindcss from '@tailwindcss/vite'
import markdownItContainer from 'markdown-it-container'
import { tabsMarkdownPlugin } from 'vitepress-plugin-tabs'
import { generateSidebar } from 'vitepress-sidebar'

// 即时重定向脚本。
// - 构建时由 transformHtml 注入到 404 页面的 <head> 最前面，因此在样式表、
//   字体等阻塞资源之前执行，用户不会先看到 404 内容；
// - 开发服务器由下方 vite 插件的 transformIndexHtml 注入，保证 dev/prod 行为一致。
// 注意：正则中的反斜杠在模板字符串里需要写成 \\。
const languageRedirectScript = `(function () {
        try {
            var base = '/'
            var langs = ['zh', 'en', 'ru', 'id', 'jp', 'tw']
            var pathname = window.location.pathname || '/'
            var relative = pathname.indexOf(base) === 0 ? pathname.slice(base.length) : pathname
            relative = relative.replace(/^\\/+/, '')

            // 首页由 docs/index.md 处理
            if (!relative || relative === 'index' || relative === 'index.html') return

            // 已带语言前缀，正常显示页面（或 404）
            if (langs.indexOf(relative.split('/')[0]) !== -1) return

            // 静态资源不处理，但兼容 *.html 的旧链接
            var isHtml = /\\.html$/.test(relative)
            if (relative.indexOf('.') !== -1 && !isHtml) return
            var normalized = isHtml ? relative.slice(0, -5) : relative

            var raw = (navigator.language || navigator.userLanguage || '').toLowerCase()
            var lang
            if (raw.indexOf('ja') === 0) {
                lang = 'jp'
            } else if (raw.indexOf('zh') === 0) {
                lang = /-(tw|hk|mo|hant)(-|$)/.test(raw) ? 'tw' : 'zh'
            } else {
                var primary = raw.split('-')[0]
                lang = langs.indexOf(primary) !== -1 ? primary : 'en'
            }

            var target = (base + lang + '/' + normalized).replace(/\\/{2,}/g, '/')
            window.location.replace(target + window.location.search + window.location.hash)
        } catch (e) {
            // 重定向失败时保持页面可用
        }
    })()`

const upstreamCopyright = `版权所有 © 2023-${new Date().getFullYear()} DGP-Studio with 2025-${new Date().getFullYear()} Millennium-Science-Technology-R-D-Institute with 2025-${new Date().getFullYear()} SnapHutao Remastering Project`

export default defineConfig({
    base: '/',
    title: 'Snap Hutao Extended',
    description: 'Snap Hutao Unofficial Extended (HutaoUE) · SnapHutaoExtended',
    outDir: './dist',
    publicDir: 'public',
    ignoreDeadLinks: true,
    cleanUrls: true,
    lastUpdated: true,
    markdown: {
        config(md: any) {
            md.use(tabsMarkdownPlugin)

            // VitePress uses the raw inline source for the permalink's accessible name.
            // Keep the parsed heading children and explicit IDs intact for rendering.
            md.core.ruler.before('anchor', 'plain-permalink-titles', ({ tokens }) => {
                for (let i = 0; i + 1 < tokens.length; i++) {
                    if (tokens[i].type !== 'heading_open') continue
                    const heading = tokens[i + 1]
                    const label = heading.content
                        .replace(/\s+\{#[\p{L}\p{M}\p{N}_-]+\}\s*$/u, '')
                        .replace(/\s+<Badge\b[^>]*\/>\s*$/, '')
                    if (label.trim()) heading.content = label
                }
            })

            // 注册自定义容器：
            // 输出与其它容器相同的结构，但使用 .caution 类以供样式覆盖
            // 因为 VitePress 内置只支持 tip/warning/danger/info/details
            // 我们使用 markdown-it-container 显式注册 caution
            md.use(markdownItContainer, 'caution', {
                render(tokens: any[], idx: number) {
                    const token = tokens[idx]
                    if (token.nesting === 1) {
                        // render an empty title element; label will be provided via CSS based on html[lang]
                        return '<div class="caution custom-block"><p class="custom-block-title" data-i18n="caution"></p>'
                    } else {
                        return '</div>'
                    }
                },
            })
            // 注册 important 容器（内容名称：重要）
            md.use(markdownItContainer, 'important', {
                render(tokens: any[], idx: number) {
                    const token = tokens[idx]
                    if (token.nesting === 1) {
                        // empty title; use CSS for localized text
                        return '<div class="important custom-block"><p class="custom-block-title" data-i18n="important"></p>'
                    } else {
                        return '</div>'
                    }
                },
            })

            // Older release notes refer to upstream trackers. Preserve those numbers as plain text.
            md.core.ruler.after('inline', 'hutao-issue-links', ({ tokens, env, Token }) => {
                const path = env.relativePath || ''
                if (path.includes('/statements/update-log-pre-')) return
                for (const [i, token] of tokens.entries()) {
                    if (token.type !== 'inline') continue
                    if (path.endsWith('/statements/update-log.md') && tokens[i - 1]?.tag === 'h2' &&
                        /^2\.0\.2 Release\b/.test(token.content)) break

                    let inLink = false
                    token.children = token.children.flatMap(child => {
                        if (child.type === 'link_open') inLink = true
                        if (child.type === 'link_close') inLink = false
                        if (inLink || child.type !== 'text' || !child.content.includes('#')) return child
                        const parts = []
                        let offset = 0
                        for (const match of child.content.matchAll(/(?<![a-zA-Z0-9/])#(\d+)(?![a-zA-Z0-9])/g)) {
                            if (offset < match.index) parts.push({ ...child, content: child.content.slice(offset, match.index) })
                            const link = new Token('link_open', 'a', 1)
                            link.attrSet('href', `https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/issues/${match[1]}`)
                            parts.push(link, { ...child, content: match[0] }, new Token('link_close', 'a', -1))
                            offset = match.index + match[0].length
                        }
                        if (!offset) return child
                        if (offset < child.content.length) parts.push({ ...child, content: child.content.slice(offset) })
                        return parts
                    })
                }
            })
        },
        html: true,
        container: {
            tipLabel: '提示',
            warningLabel: '注意',
            dangerLabel: '警告',
            infoLabel: '信息',
            detailsLabel: '详细信息'
        }
    },
    head: [
        ['link', { rel: 'icon', href: '/favicon.ico' }],
    ],
    // 仅 404 页面需要即时重定向：静态托管在找不到无语言前缀的路径时返回 404.html。
    // 插入到 <meta charset> 之后、<head> 中所有阻塞资源之前，确保重定向先于首屏渲染。
    transformHtml(html, _id, { page }) {
        if (page !== '404.md') return
        return html.replace(
            '<meta charset="utf-8">',
            `<meta charset="utf-8">\n    <script>${languageRedirectScript}</script>`
        )
    },
    locales: {
        root: {
            title: '胡桃延续版',
            label: ' ',
            lang: 'zh-CN',
        },
        en: {
            title: 'Snap Hutao Extended',
            description: "Snap Hutao Unofficial Extended (HutaoUE) brings the game launcher, Wish history, achievements and real-time notes together. Maintained by SnapHutaoExtended.",
            label: 'English',
            lang: 'en-US',
            link: '/en/',
            themeConfig: {
                editLink: {
                    pattern: 'https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Docs/blob/main/docs/:path',
                    text: 'View this page on GitHub',
                },
                footer: {
                    message: '<a href="https://hutao.dakang233.com/">Snap Hutao Extended</a> · <a href="https://github.com/SnapHutaoExtended">SnapHutaoExtended</a>',
                    copyright: upstreamCopyright,
                },
                nav: [
                    { text: 'Home', link: '/en/' },
                    { text: 'Document', link: '/en/menu' },
                    { text: 'Download', link: '/en/download' },
                    { text: 'Source', link: '/en/development/repositories' },
                    {
                        text: 'Help & Support',
                        items: [
                            { text: 'Update Log', link: '/en/statements/update-log' },
                            {
                                text: 'Service Availability',
                                items: [
                                    { text: 'Snap Hutao Extended', link: 'https://hutao.dakang233.com/' },
                                ],
                            },
                            {
                                text: 'Issues & Feedback',
                                items: [
                                    { text: 'FAQ', link: '/en/advanced/FAQ' },
                                    { text: 'Report Issue', link: '/en/statements/bug-report' },
                                ],
                            },
                        ],
                    },
                ],
            }
        },
        zh: {
            title: '胡桃延续版',
            description: "胡桃非官方延续版（HutaoUE）由 SnapHutaoExtended 独立维护，提供游戏启动、祈愿记录、成就管理和实时便笺等功能。",
            label: '简体中文',
            lang: 'zh-CN',
            link: '/zh/',
            themeConfig: {
                editLink: {
                    pattern: 'https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Docs/blob/main/docs/:path',
                    text: '在 GitHub 上查看本页源码',
                },
                footer: {
                    message: '<a href="https://hutao.dakang233.com/">胡桃延续版</a> · <a href="https://github.com/SnapHutaoExtended">SnapHutaoExtended</a>',
                    copyright: upstreamCopyright,
                },
                nav: [
                    { text: '首页', link: '/zh/' },
                    { text: '文档', link: '/zh/menu' },
                    { text: '下载', link: '/zh/download' },
                    { text: '源码', link: '/zh/development/repositories' },
                    {
                        text: '帮助与支持',
                        items: [
                            { text: '更新日志', link: '/zh/statements/update-log' },
                            {
                                text: '服务可用性',
                                items: [
                                    { text: '胡桃延续版', link: 'https://hutao.dakang233.com/' },
                                ],
                            },
                            {
                                text: '问题与反馈',
                                items: [
                                    { text: '常见问题', link: '/zh/advanced/FAQ' },
                                    { text: '反馈问题', link: '/zh/statements/bug-report' },
                                ],
                            },
                        ],
                    },
                ],
            }
        },
        ru: {
            title: 'Snap Hutao Extended',
            description: "Snap Hutao Unofficial Extended (HutaoUE) объединяет запуск игры, историю молитв, достижения и заметки в реальном времени. Проект независимо поддерживает SnapHutaoExtended.",
            label: 'Русский',
            lang: 'ru-RU',
            link: '/ru/',
            themeConfig: {
                editLink: {
                    pattern: 'https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Docs/blob/main/docs/:path',
                    text: 'Посмотреть исходный текст страницы на GitHub',
                },
                footer: {
                    message: '<a href="https://hutao.dakang233.com/">Snap Hutao Extended</a> · <a href="https://github.com/SnapHutaoExtended">SnapHutaoExtended</a>',
                    copyright: upstreamCopyright,
                },
                nav: [
                    { text: 'Главная', link: '/ru/' },
                    { text: 'Документация', link: '/ru/menu' },
                    { text: 'Скачать', link: '/ru/download' },
                    { text: 'Исходный код', link: '/ru/development/repositories' },
                    {
                        text: 'Помощь и поддержка',
                        items: [
                            { text: 'Журнал обновлений', link: '/ru/statements/update-log' },
                            {
                                text: 'Доступность сервиса',
                                items: [
                                    { text: 'Snap Hutao Extended', link: 'https://hutao.dakang233.com/' },
                                ],
                            },
                            {
                                text: 'Проблемы и обратная связь',
                                items: [
                                    { text: 'Часто задаваемые вопросы', link: '/ru/advanced/FAQ' },
                                    { text: 'Сообщить о проблеме', link: '/ru/statements/bug-report' },
                                ],
                            },
                        ],
                    },
                ],
            }
        },
        id: {
            title: 'Snap Hutao Extended',
            description: "Snap Hutao Unofficial Extended (HutaoUE) menggabungkan peluncur gim, riwayat Permohonan, pencapaian, dan catatan waktu nyata. Dikelola secara independen oleh SnapHutaoExtended.",
            label: 'Bahasa Indonesia',
            lang: 'id-ID',
            link: '/id/',
            themeConfig: {
                editLink: {
                    pattern: 'https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Docs/blob/main/docs/:path',
                    text: 'Lihat sumber halaman ini di GitHub',
                },
                footer: {
                    message: '<a href="https://hutao.dakang233.com/">Snap Hutao Extended</a> · <a href="https://github.com/SnapHutaoExtended">SnapHutaoExtended</a>',
                    copyright: upstreamCopyright,
                },
                nav: [
                    { text: 'Beranda', link: '/id/' },
                    { text: 'Dokumentasi', link: '/id/menu' },
                    { text: 'Unduh', link: '/id/download' },
                    { text: 'Kode sumber', link: '/id/development/repositories' },
                    {
                        text: 'Bantuan dan Dukungan',
                        items: [
                            { text: 'Log Pembaruan', link: '/id/statements/update-log' },
                            {
                                text: 'Ketersediaan Layanan',
                                items: [
                                    { text: 'Snap Hutao Extended', link: 'https://hutao.dakang233.com/' },
                                ],
                            },
                            {
                                text: 'Masalah dan Umpan Balik',
                                items: [
                                    { text: 'FAQ', link: '/id/advanced/FAQ' },
                                    { text: 'Laporkan Masalah', link: '/id/statements/bug-report' },
                                ],
                            },
                        ],
                    },
                ],
            }
        },
        jp: {
            title: 'Snap Hutao Extended',
            description: "Snap Hutao Unofficial Extended（HutaoUE）は、ゲームの起動、祈願履歴、アチーブメント管理、リアルタイムノートをまとめて使えるツールです。SnapHutaoExtended が独自に保守しています。",
            label: '日本語',
            lang: 'ja-JP',
            link: '/jp/',
            themeConfig: {
                editLink: {
                    pattern: 'https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Docs/blob/main/docs/:path',
                    text: 'GitHub でこのページのソースを見る',
                },
                footer: {
                    message: '<a href="https://hutao.dakang233.com/">Snap Hutao Extended</a> · <a href="https://github.com/SnapHutaoExtended">SnapHutaoExtended</a>',
                    copyright: upstreamCopyright,
                },
                nav: [
                    { text: 'ホーム', link: '/jp/' },
                    { text: 'ドキュメント', link: '/jp/menu' },
                    { text: 'ダウンロード', link: '/jp/download' },
                    { text: 'ソースコード', link: '/jp/development/repositories' },
                    {
                        text: 'ヘルプとサポート',
                        items: [
                            { text: '更新履歴', link: '/jp/statements/update-log' },
                            {
                                text: 'サービスの可用性',
                                items: [
                                    { text: 'Snap Hutao Extended', link: 'https://hutao.dakang233.com/' },
                                ],
                            },
                            {
                                text: '問題とフィードバック',
                                items: [
                                    { text: 'FAQ', link: '/jp/advanced/FAQ' },
                                    { text: '問題を報告', link: '/jp/statements/bug-report' },
                                ],
                            },
                        ],
                    },
                ],
            }
        },
        tw: {
            title: '胡桃延續版',
            description: "胡桃非官方延續版（HutaoUE）由 SnapHutaoExtended 獨立維護，提供遊戲啟動、祈願紀錄、成就管理與即時便箋等功能。",
            label: '繁體中文',
            lang: 'zh-TW',
            link: '/tw/',
            themeConfig: {
                editLink: {
                    pattern: 'https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Docs/blob/main/docs/:path',
                    text: '在 GitHub 上檢視本頁原始碼',
                },
                footer: {
                    message: '<a href="https://hutao.dakang233.com/">胡桃延續版</a> · <a href="https://github.com/SnapHutaoExtended">SnapHutaoExtended</a>',
                    copyright: upstreamCopyright,
                },
                nav: [
                    { text: '首頁', link: '/tw/' },
                    { text: '文檔', link: '/tw/menu' },
                    { text: '下載', link: '/tw/download' },
                    { text: '原始碼', link: '/tw/development/repositories' },
                    {
                        text: '幫助與支援',
                        items: [
                            { text: '更新日誌', link: '/tw/statements/update-log' },
                            {
                                text: '服務可用性',
                                items: [
                                    { text: '胡桃延續版', link: 'https://hutao.dakang233.com/' },
                                ],
                            },
                            {
                                text: '問題與回饋',
                                items: [
                                    { text: '常見問題', link: '/tw/advanced/FAQ' },
                                    { text: '回饋問題', link: '/tw/statements/bug-report' },
                                ],
                            },
                        ],
                    },
                ],
            }
        },
    },
    themeConfig: {
        siteTitle: false,

        sidebar: generateSidebar([
            {
                documentRootPath: 'docs',
                scanStartPath: 'zh',
                resolvePath: '/zh/',
                useTitleFromFrontmatter: true,
                useTitleFromFileHeading: true,
                useFolderTitleFromIndexFile: true,
                useFolderLinkFromIndexFile: true,
                sortMenusByFrontmatterOrder: true,
                hyphenToSpace: true,
                excludePattern: ['zh/index.md', 'zh/menu.md'],
                collapsed: false,
                capitalizeFirst: true,
            },
            {
                documentRootPath: 'docs',
                scanStartPath: 'en',
                resolvePath: '/en/',
                useTitleFromFrontmatter: true,
                useTitleFromFileHeading: true,
                useFolderTitleFromIndexFile: true,
                useFolderLinkFromIndexFile: true,
                sortMenusByFrontmatterOrder: true,
                hyphenToSpace: true,
                excludePattern: ['en/index.md', 'en/menu.md'],
                collapsed: false,
                capitalizeFirst: true,
            },
            {
                documentRootPath: 'docs',
                scanStartPath: 'ru',
                resolvePath: '/ru/',
                useTitleFromFrontmatter: true,
                useTitleFromFileHeading: true,
                useFolderTitleFromIndexFile: true,
                useFolderLinkFromIndexFile: true,
                sortMenusByFrontmatterOrder: true,
                hyphenToSpace: true,
                excludePattern: ['ru/index.md', 'ru/menu.md'],
                collapsed: false,
                capitalizeFirst: true,
            },
            {
                documentRootPath: 'docs',
                scanStartPath: 'id',
                resolvePath: '/id/',
                useTitleFromFrontmatter: true,
                useTitleFromFileHeading: true,
                useFolderTitleFromIndexFile: true,
                useFolderLinkFromIndexFile: true,
                sortMenusByFrontmatterOrder: true,
                hyphenToSpace: true,
                excludePattern: ['id/index.md', 'id/menu.md'],
                collapsed: false,
                capitalizeFirst: true,
            },
            {
                documentRootPath: 'docs',
                scanStartPath: 'jp',
                resolvePath: '/jp/',
                useTitleFromFrontmatter: true,
                useTitleFromFileHeading: true,
                useFolderTitleFromIndexFile: true,
                useFolderLinkFromIndexFile: true,
                sortMenusByFrontmatterOrder: true,
                hyphenToSpace: true,
                excludePattern: ['jp/index.md', 'jp/menu.md'],
                collapsed: false,
                capitalizeFirst: true,
            },
            {
                documentRootPath: 'docs',
                scanStartPath: 'tw',
                resolvePath: '/tw/',
                useTitleFromFrontmatter: true,
                useTitleFromFileHeading: true,
                useFolderTitleFromIndexFile: true,
                useFolderLinkFromIndexFile: true,
                sortMenusByFrontmatterOrder: true,
                hyphenToSpace: true,
                excludePattern: ['tw/index.md', 'tw/menu.md'],
                collapsed: false,
                capitalizeFirst: true,
            }
        ]),
        logo: '/assets/logo.png',
        search: {
            provider: 'local',
            options: {
                locales: {
                    zh: {
                        translations: {
                            button: {
                                buttonText: '搜索文档',
                                buttonAriaLabel: '搜索文档'
                            },
                            modal: {
                                noResultsText: '无法找到相关结果',
                                resetButtonTitle: '清除查询条件',
                                footer: {
                                    selectText: '选择',
                                    navigateText: '切换'
                                }
                            }
                        }
                    },
                    tw: {
                        translations: {
                            button: {
                                buttonText: '搜尋文檔',
                                buttonAriaLabel: '搜尋文檔'
                            },
                            modal: {
                                noResultsText: '無法找到相關結果',
                                resetButtonTitle: '清除查詢條件',
                                footer: {
                                    selectText: '選擇',
                                    navigateText: '切換'
                                }
                            }
                        }
                    }
                }
            }
        },
        socialLinks: [
            { icon: 'github', link: 'https://github.com/SnapHutaoExtended' },
        ],
        footer: {
            message: '<a href="https://hutao.dakang233.com/">Snap Hutao Extended</a> · <a href="https://github.com/SnapHutaoExtended">SnapHutaoExtended</a>',
            copyright: upstreamCopyright,
        },
    },
    vue: {
        template: {
            compilerOptions: {
                isCustomElement: (tag: string) => tag === 'ms-store-badge',
            },
        },
    },
    vite: {
        plugins: [
            tailwindcss(),
            {
                name: 'base-redirect',
                configureServer(server: any) {
                    server.middlewares.use((req: any, res: any, next: any) => {
                        if (req.url === '') {
                            res.writeHead(301, { Location: '/' })
                            res.end()
                        } else {
                            next()
                        }
                    })
                },
                // VitePress 只在 dev 下调用 Vite 的 transformIndexHtml；
                // 生产构建由顶层的 transformHtml 注入，二者共用同一段脚本。
                transformIndexHtml(html: string) {
                    const script = `<script>${languageRedirectScript}</script>`
                    const charset = '<meta charset="utf-8">'
                    // 保持在 charset 声明之后，避免把 <meta charset> 挤出前 1024 字节
                    return html.includes(charset)
                        ? html.replace(charset, `${charset}\n${script}`)
                        : html.replace('<head>', `<head>\n${script}`)
                }
            }
        ],
        build: {
            chunkSizeWarningLimit: 1500,
        },
    },
})
