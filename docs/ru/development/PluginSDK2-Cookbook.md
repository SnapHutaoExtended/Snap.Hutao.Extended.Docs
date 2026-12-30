---
title: "Добавление функций плагина"
description: "Добавьте в шаблон настройку счётчика, элемент навигации, команду и уведомление. Каждая возможность в манифесте соответствует API приложения."
order: 12
---

# Добавление функций плагина

Добавьте в шаблон настройку счётчика, элемент навигации, команду и уведомление. Каждая возможность в манифесте соответствует API приложения.

## Обзор

| Возможность | WinRT | C# |
| --- | --- | --- |
| `settings` | `IPluginSettings` | `Context.Settings` |
| `notifications` | `IPluginNotifications` | `Context.Notify` |
| `navigation` | `IPluginContributions.RegisterView / RegisterNavigationItem` | `Context.RegisterView / RegisterNavigationItem` |
| `commands` | `IPluginContributions.RegisterCommand` | `Context.RegisterCommand` |
| `dialogs` | `IPluginDialogs` | `Context.ShowMessageAsync` |
| `xaml` | `IPluginUi` | `Context.LoadXaml / ParseXaml` |
| `game-path` | `IHutaoGamePathService` | `Context.GamePath` |
| `game-libraries` | `manifest.gameLibraries` | `manifest.gameLibraries` |

## Действия

Сохраните остальные поля шаблона и задайте capabilities следующим массивом. `navigation` отвечает за страницы и меню, `commands` — за команды, `settings` — за сохраняемые настройки.
```json
["navigation", "settings", "commands", "notifications", "dialogs"]
```

В `Plugin.cs` шаблона C# сохраните `Exports`, директивы using и пространство имён; замените класс `MyPlugin`. Имя настройки уникально в плагине. По завершении SetValueAsync обновляются хранилище и кеш, уведомляются подписчики.
```csharp
public sealed class MyPlugin : HutaoPlugin
{
    private PluginSetting<int> counter = null!;

    public override void OnLoad(PluginContext context)
    {
        counter = context.Settings.Register("Counter", 0, "Number of clicks");
    }

    public override void OnEnable()
    {
        Context.RegisterView("counter", CreateView);
        Context.RegisterNavigationItem("counter-nav", "Counter", "\uE74C", "counter");
        Context.RegisterCommand("increment", "Increment", async () =>
        {
            await counter.SetValueAsync(counter.Value + 1);
            Context.Notify(NotificationKind.Success, "Counter updated");
        });
        Context.RegisterCommand("reset", "Reset", async () =>
        {
            if (await Context.ShowMessageAsync("Counter", "Reset to zero?") == DialogResult.Primary)
            {
                await counter.ResetAsync();
            }
        });
    }

    private PluginView CreateView()
    {
        PluginPage page = new();
        void Refresh() => page.ActionButton.Content = counter.Value.ToString();
        Refresh();
        IDisposable subscription = counter.Subscribe(Refresh);
        return new(page, subscription.Dispose);
    }
}
```

Выполните Increment для обновления счётчика на странице. При закрытии PluginView освобождает подписку. Reset ожидает результат диалога и восстанавливает значение при Primary. В C++ вызовите RegisterInt32 в OnLoad, зарегистрируйте IPluginCommand и IPluginViewFactory в OnEnable, сохраните IPluginRegistration и отзовите их в OnDisable.

## Примеры


```cpp
void OnLoad(IPluginContext const& value)
{
    context = value;
    context.Settings().RegisterInt32(L"Counter", 0, L"Number of clicks");
}

void OnEnable()
{
    auto contributions = context.Contributions();
    viewRegistration = contributions.RegisterView(L"counter", get_strong().as<IPluginViewFactory>());
    navigationRegistration = contributions.RegisterNavigationItem(L"counter-nav", L"Counter", L"\uE74C", L"counter");
}
```

## Игровые библиотеки

Возможность `game-libraries` не включается функцией загрузки из `IPluginContext` — это сочетание объявления в манифесте и цепочки авторизованного запуска хоста. Если плагин использует обычную точку входа и страницы хоста, объявлять эту возможность для обычных функций не нужно. Если плагину действительно нужна нативная библиотека в игровом процессе, добавьте в манифест возможность и явный путь:

```json
"capabilities": ["settings", "game-libraries"],
"gameLibraries": ["inject/MyGameHelper.dll"]
```

В каталоге подготовки файл размещают в `inject/` верхнего уровня. Библиотека должна быть нативной DLL x64 с уникальным путём, а манифест может содержать не более 16 таких записей. Посторонние файлы, DLL из вложенных каталогов и необъявленное содержимое `inject/` в список загрузки не попадают. DLL плагина может подготавливать рабочие данные через собственные настройки, файлы и память процесса; интерфейсы текущего SDK не предоставляют плагинам вызовов для произвольной загрузки модулей в игровой процесс или создания удалённых потоков.

Хост применяет объявление только к одобренным, включённым и активным плагинам. Когда пользователь запускает игру через Snap Hutao и включает обычную игровую инъекцию, а сервер выдаёт разрешение, хост сначала загружает проверенный Island, а затем — объявленные игровые библиотеки. При обычном запуске, работе без сети, отсутствии входа, отсутствии разрешения сервера или невыполнении условий авторизации для версии либо устройства игра запускается обычным образом, а библиотеки не загружаются. Поля манифеста описаны в разделе [«Формат пакета плагина»](./PluginSDK2-Packages.md), а полные условия авторизации и загрузки — в статье [«Архитектура плагинов»](./PluginSDK2-Architecture.md).

Настройки поддерживают Int32, Boolean и String. Регистрация выполняется в OnLoad, запись и сброс — в активном сеансе. Значения хранятся в `Plugins/<id>/<name>.json`; имена регистронезависимы, значения совпадающего типа сохраняются. Лимиты: 128 настроек, 32 наблюдателя, 16 представлений, 16 элементов навигации, 64 команды.

IHutaoGamePathService.LocateAsync требует game-path и активного UI-сеанса. Возвращает найденный путь; пустая строка означает отсутствие результата. Вызов может обновить конфигурацию пути. C# использует Context.GamePath, C++ — запрос по IID и приведение. Неизвестная или недоступная служба возвращает null. PrototypeHost предоставляет тестовый путь, приложение — реальную службу.

## Исходный код

- [`samples/CSharpAot`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/samples/CSharpAot)
- [`samples/CppCore`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/samples/CppCore)

## См. также

- [Справочник API](./PluginSDK2-API.md)
- [Формат пакета плагина](./PluginSDK2-Packages.md)
- [Разработка страниц XAML](./PluginSDK2-Xaml.md)
