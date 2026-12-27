---
category: [open source, разработка]
tag: ["разработка", "GitHub"]
icon: iconfont icon-code
order: 3
description: Snap Hutao использует C# и .NET Framework для разработки настольного клиента и сервера. Мы приветствуем отзывы от сообщества открытого исходного кода. Если вы хотите внести свой вклад в код, пожалуйста, прочтите это руководство.
banner: https://opengraph.snapgenshin.cn/generate?url=https://hut.ao/zh/development/contribute.html
---

::: important
Это перевод, выполненный моделью Google Gemini. Мы приветствуем исправления через PR.
:::

# Внесение своего вклада в код

Snap Hutao использует `C#` и `.NET Framework` для разработки настольного клиента и сервера. Мы приветствуем отзывы от сообщества открытого исходного кода. Если вы заинтересованы в том, чтобы внести свой вклад в код, пожалуйста, прочтите это руководство.

Репозитории исходного кода Snap Hutao Extended закрыты. Чтобы открыть ссылки на код, клонировать репозиторий или предложить изменения, нужен доступ на GitHub.

Вы можете просмотреть все текущие [нерешенные проблемы](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/issues) на GitHub.

## <HopeIcon icon="iconfont icon-visual-studio" size="1.5rem" color="rgb(193,142,241)" /> Настройка проекта Snap.Hutao
Для получения более подробной информации о внесении вклада, пожалуйста, обратитесь к [CONTRIBUTING.md](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/CONTRIBUTING.md) на GitHub.
Это руководство не является обязательным; вы можете адаптировать его в соответствии с вашими личными привычками для различных ситуаций.
1. Скачайте и установите [Visual Studio 2026](https://visualstudio.microsoft.com/downloads/)
   - Необходимо установить следующие компоненты:
     - `.NET desktop development` (Разработка классических приложений .NET)
     - `Desktop development with C++` (Разработка классических приложений на C++)
     - `Windows application development` (Разработка приложений Windows)
2. Используйте Git для клонирования репозитория проекта: `git clone git@github.com:SnapHutaoExtended/Snap.Hutao.Extended.git`.
3. Новую ветку для разработки можно создать от `main`.
4. Откройте решение проекта (Solution) в Visual Studio, используя соответствующий файл `src/Snap.Hutao.Extended/Snap.Hutao.Extended.slnx`, и можно начинать разработку.

## <HopeIcon icon="iconfont icon-debug" size="1.5rem" color="rgb(73,156,84)" /> Включение отладки

1. Скачайте и установите [Sysinternals Suite](https://www.microsoft.com/store/productid/9P7KNL5RWT25) (из Microsoft Store) или с [официального сайта Microsoft](https://learn.microsoft.com/zh-cn/sysinternals/downloads/sysinternals-suite).
2. Найдите и запустите `DebugView` (в меню «Пуск» или в распакованных файлах).
3. Запустите основную программу Snap Hutao.
4. Наблюдайте за отладочной информацией, выводимой `DebugView`.

## <HopeIcon icon="iconfont icon-pull-request" size="1.5rem" color="rgb(130,80,223)"/> Отправка Pull Request

- Перед отправкой запроса на слияние уточните у сопровождающих, какую ветку выбрать.
- Если ваш код связан с существующей проблемой, используйте [ключевые слова](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/using-keywords-in-issues-and-pull-requests), чтобы связать ваш PR с соответствующей проблемой. Это приведет к автоматическому закрытию связанной проблемы при слиянии PR с веткой `main`.

## <HopeIcon icon="iconfont icon-build-package" size="1.5rem" color="rgb(254,189,105)" /> Тестирование сборки пакета

Проверьте ветку и коммит сборки в [процессе Alpha](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/actions/workflows/alpha.yml). Тестовые сборки и стабильные пакеты выпускаются отдельно. Перед установкой стабильной версии сверьте издателя и сертификат с [руководством по установке](../quick-start.md).
