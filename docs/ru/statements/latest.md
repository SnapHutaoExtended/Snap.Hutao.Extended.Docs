---
description: "Этот хотфикс исправляет сбой запуска игры после включения обычной инъекции и восстанавливает исходное описание функции."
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

# 2.1.11.1 Release

Этот хотфикс исправляет **сбой запуска игры после включения обычной инъекции** и восстанавливает исходное описание функции.

## 🔨 Исправления

- **【🔨Исправлено】** Устранён исключительный сбой маршалинга в клиенте Native AOT при проверке подписи Authenticode плагина инъекции, мешавший запуску игрового процесса.
- **【🔨Исправлено】** Восстановлено исходное описание функции инъекции. Серверная авторизация, проверка загрузки и подписи, а также плановая очистка кэша не изменены.

## Примечания

Обновление с 2.1.11.0 выполняется напрямую, переносить `Userdata.db` не нужно. Обычная инъекция по-прежнему требует входа в учётную запись Hu Tao Cloud и действующего разрешения сервера. Embedded Yae не зависит от неё.

[Полный список изменений](/ru/statements/update-log)

[Сохранение учётных записей и баз данных](/ru/advanced/msix-migration)

[Руководство по установке](/ru/quick-start) · [Сообщить о проблеме](/ru/statements/bug-report)

[简体中文](/zh/statements/latest) · [繁體中文](/tw/statements/latest) · [English](/en/statements/latest) · [日本語](/jp/statements/latest) · [Bahasa Indonesia](/id/statements/latest) · [Русский](/ru/statements/latest)