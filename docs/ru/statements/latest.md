---
description: "В этом выпуске мы привели к единому виду названия проектов и инструментов для разработки плагинов и исправили ошибку первой сборки плагина по шаблону C#."
comment: false
externalLinkIcon: false
index: false
sidebar: false
navbar: false
footer: false
copyright: false
editLink: false
breadcrumbExclude: true
breadcrumb: false
lastUpdated: false
contributors: false
backToTop: false
pageInfo: false
---

# 2.1.9.0 Release

В этом выпуске мы привели к единому виду **названия проектов и инструментов для разработки плагинов** и исправили ошибку первой сборки плагина по шаблону C#.

## ✨ Улучшения

- **【✨Улучшение】** Имена проектов клиента, установщика и инструментов для плагинов теперь начинаются с `Snap.Hutao.Extended`. В документации обновлены пути, команды сборки и [пример создания плагина](/ru/development/PluginSDK2-GettingStarted).
- **【✨Улучшение】** Пакет SDK для плагинов теперь называется `Snap.Hutao.Extended.Plugin.SDK`. Идентификаторы служб и контрактов WinRT в приложении не изменились.

## 🔨 Исправления

- **【🔨Исправление】** Исправлена ошибка, из-за которой при первой отдельной сборке плагина по шаблону C# компилятор мог не найти `Plugin_XamlTypeInfo`.

## Примечание

Для перехода с версии 2.1.8.0 проверьте наличие обновлений в приложении. Удалять программу или переносить `Userdata.db` вручную не нужно. Старые ссылки на страницу «План развития» по-прежнему работают.

[Полный список изменений](/ru/statements/update-log)

[Сохранение учётных записей и баз данных](/ru/advanced/msix-migration)

[Руководство по установке](/ru/quick-start) · [Сообщить о проблеме](/ru/statements/bug-report)

[简体中文](/zh/statements/latest) · [繁體中文](/tw/statements/latest) · [English](/en/statements/latest) · [日本語](/jp/statements/latest) · [Bahasa Indonesia](/id/statements/latest) · [Русский](/ru/statements/latest)
