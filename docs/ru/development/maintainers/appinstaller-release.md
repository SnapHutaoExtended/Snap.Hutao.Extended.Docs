---
title: "Каналы выпуска и обновление приложения"
description: "Стабильные пакеты Snap Hutao Extended размещаются в R2. Резервные ссылки доступны на GitHub Releases."
order: 2
---

# Каналы выпуска и обновление приложения

Стабильные пакеты Snap Hutao Extended размещаются в R2. Резервные ссылки доступны на [GitHub Releases](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Static/releases/latest).

## Артефакты установки

При обновлении Windows проверяет идентификатор пакета, издателя, подпись и версию. Сверьте приведённые ниже данные стабильной версии.

- `Identity Name="Snap.Hutao.Extended"`
- `Publisher="CN=SnapHutaoExtended, OU=SnapHutaoExtended Windows, O=Dakang233"`
- [App Installer](https://static-hutao.dakang233.com/_assets/Snap.Hutao.Extended.appinstaller)
- `Snap.Hutao.Extended_<version>_x64.msix`
- `Snap.Hutao.Extended.Deployment_<version>_x64.exe`

## Процесс публикации

Сначала опубликуйте и проверьте подписанные файлы с номерами версий и их зависимости, затем обновите дескриптор установщика и списки версий. Храните промежуточные сборки CI отдельно от опубликованных файлов. В изолированной среде проверьте установку с нуля, обновление и сохранность базы данных.


## Исходный код

- [`publish.cake`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/publish.cake)
- [Snap.Hutao.Extended.Deployment](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Deployment)

## Исходный проект и записи проверки

- [`appinstaller-release.md`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/62fd33d7128a591ffdc45f403b630a6badc4184d/docs/appinstaller-release.md)

## См. также

- [Руководства сопровождающих](./index.md)
