---
title: "Сборка и проверка клиента"
order: 1
comment: false
---

# Сборка и проверка клиента

Установите .NET 11 SDK, Windows SDK и инструменты Visual Studio для разработки классических приложений на C++ в Windows x64. Выполните команды из корня [репозитория клиента](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended).

Откройте [основное решение](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/src/Snap.Hutao.Extended/Snap.Hutao.Extended.slnx) в Visual Studio. Проекты клиента и базы данных используют общий [генератор исходного кода](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.SourceGeneration). Имена проектов и управляемых пространств имён начинаются с `Snap.Hutao.Extended`. Идентификаторы баз данных, имена нативных DLL, контракты WinRT плагинов и имена служб сохранились.

## Сборка и тестирование

```powershell
dotnet tool restore
dotnet cake --publishAot=false
dotnet test src/Snap.Hutao.Extended/Snap.Hutao.Extended.Test -c Release
dotnet run --project src/Snap.Hutao.Extended/Snap.Hutao.Extended.Database.Schema -c Release -p:SkipDatabaseGeneration=true -- . --verify
```

Локальная сборка Cake пропускает этап подписи релиза. Официальную подписанную версию можно получить по ссылкам в [инструкции по установке](/ru/quick-start).

## Проверка перед упаковкой

Укажите каталог публикации в `$publishDir`. Команда проверяет ресурсы и среду выполнения ReadyToRun. Для Native AOT замените `R2R` на `NativeAOT`.

```powershell
./scripts/Test-PackageRuntime.ps1 -PublishDirectory $publishDir -RuntimeKind R2R
```

Для создания значков установите Pillow. Скрипт добавляет надпись EXTENDED к исходному изображению без текста. Параметр `--font` позволяет выбрать шрифт.

```powershell
python scripts/Export-ExtendedIcons.py
```

## Локальные ресурсы для отладки

Разместите проверенные пакеты, метаданные, ZIP-архивы первого запуска и изображения по исходным путям на доверенном зеркале на компьютере или в локальной сети. Перед запуском сборки Debug укажите в `HUTAO_DEV_ASSET_ORIGIN` адрес HTTP или HTTPS с петлевым или частным IPv4-адресом. Порт необязателен. Не включайте учётные данные, подкаталоги, параметры запроса и фрагменты.

Зеркало должно напрямую отвечать на запросы `GET` и `HEAD` к общедоступным ресурсам без перенаправлений. В сборках Release этой функции нет, ресурсы загружаются с R2 и GitHub.

[Репозитории исходного кода](/ru/development/repositories) · [Установщик](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Deployment) · [Технологии и благодарности](/ru/development/credits) · [Установка и обновление](/ru/quick-start)
