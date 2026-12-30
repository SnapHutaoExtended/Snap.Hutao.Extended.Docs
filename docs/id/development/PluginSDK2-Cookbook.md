---
title: "Menambahkan fitur plugin"
description: "Perluas templat dengan pengaturan penghitung, item navigasi, perintah, dan notifikasi. Setiap kapabilitas dalam manifes berkaitan dengan API host."
order: 12
---

# Menambahkan fitur plugin

Perluas templat dengan pengaturan penghitung, item navigasi, perintah, dan notifikasi. Setiap kapabilitas dalam manifes berkaitan dengan API host.

## Gambaran umum

| Kapabilitas | WinRT | C# |
| --- | --- | --- |
| `settings` | `IPluginSettings` | `Context.Settings` |
| `notifications` | `IPluginNotifications` | `Context.Notify` |
| `navigation` | `IPluginContributions.RegisterView / RegisterNavigationItem` | `Context.RegisterView / RegisterNavigationItem` |
| `commands` | `IPluginContributions.RegisterCommand` | `Context.RegisterCommand` |
| `dialogs` | `IPluginDialogs` | `Context.ShowMessageAsync` |
| `xaml` | `IPluginUi` | `Context.LoadXaml / ParseXaml` |
| `game-path` | `IHutaoGamePathService` | `Context.GamePath` |
| `game-libraries` | `manifest.gameLibraries` | `manifest.gameLibraries` |

## Langkah

Pertahankan bidang templat lainnya dan atur capabilities ke array berikut. `navigation` untuk halaman dan menu, `commands` untuk perintah pengelolaan, dan `settings` untuk pengaturan persisten.
```json
["navigation", "settings", "commands", "notifications", "dialogs"]
```

Di `Plugin.cs` templat C#, pertahankan `Exports`, using, dan namespace; ganti kelas `MyPlugin`. Nama pengaturan unik dalam plugin. Saat SetValueAsync selesai, penyimpanan dan cache diperbarui, lalu pelanggan diberi tahu.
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

Jalankan Increment untuk memperbarui penghitung. PluginView melepas langganan saat halaman ditutup. Reset menunggu hasil dialog dan memulihkan default saat Primary dipilih. Dalam C++, panggil RegisterInt32 di OnLoad, daftarkan IPluginCommand dan IPluginViewFactory di OnEnable, simpan IPluginRegistration, dan cabut di OnDisable.

## Contoh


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

## Pustaka ekstensi game

`game-libraries` tidak diaktifkan oleh fungsi pemuatan milik `IPluginContext`, melainkan merupakan gabungan antara deklarasi manifes dan rantai peluncuran yang diotorisasi host. Bila Anda tetap menggunakan entri pengelolaan plugin dan halaman host bawaan, kemampuan ini tidak perlu dideklarasikan untuk fitur biasa. Jika plugin memang perlu menjalankan pustaka native bersama proses game, tambahkan kemampuan dan jalur eksplisit pada manifes:

```json
"capabilities": ["settings", "game-libraries"],
"gameLibraries": ["inject/MyGameHelper.dll"]
```

Direktori staging menempatkan berkas tersebut di tingkat teratas `inject/`. Pustaka harus berupa DLL native x64, jalurnya unik, dan manifes dapat mencantumkan paling banyak 16 pustaka; berkas tambahan, DLL di subdirektori, atau isi `inject/` yang tidak dideklarasikan tidak masuk ke daftar pemuatan. DLL pengelola dapat menyiapkan data runtime melalui pengaturan, berkas, dan memori prosesnya sendiri; antarmuka SDK untuk plugin saat ini tidak menyediakan pemanggilan yang dapat memuat modul secara sembarang ke dalam proses game atau membuat remote thread.

Host hanya menerapkan deklarasi tersebut pada plugin yang telah disetujui, diaktifkan, dan aktif. Saat pengguna meluncurkan game melalui Snap Hutao, mengaktifkan injeksi biasa, dan otorisasi server berhasil, host terlebih dahulu memuat Island yang telah diverifikasi, kemudian memuat pustaka ekstensi game yang dideklarasikan. Pada peluncuran biasa, saat offline, belum masuk, otorisasi server tidak diperoleh, atau persyaratan versi maupun perangkat untuk otorisasi tidak terpenuhi, game diluncurkan seperti biasa dan pustaka tambahan tidak dimuat. Kolom manifes dijelaskan dalam [Format paket plugin](./PluginSDK2-Packages.md), sedangkan batas verifikasi lengkap dijelaskan dalam [Arsitektur plugin](./PluginSDK2-Architecture.md).

Pengaturan mendukung Int32, Boolean, dan String. Daftarkan saat OnLoad; tulis dan reset pada sesi aktif. Nilai disimpan di `Plugins/<id>/<name>.json`; nama tidak peka huruf besar-kecil dan tipe yang cocok memakai nilai lama. Batas per plugin: 128 pengaturan, 32 observer, 16 tampilan, 16 navigasi, dan 64 perintah.

IHutaoGamePathService.LocateAsync memerlukan game-path dan sesi UI aktif. Mengembalikan path yang ditemukan; string kosong berarti belum ditemukan. Panggilan dapat memperbarui konfigurasi path host. C# memakai Context.GamePath, C++ mencari berdasarkan IID dan melakukan cast. Layanan yang tidak tersedia mengembalikan null. PrototypeHost memberi path fixture; aplikasi memakai layanan nyata.

## Kode sumber

- [`samples/CSharpAot`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/samples/CSharpAot)
- [`samples/CppCore`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/samples/CppCore)

## Lihat juga

- [Referensi API](./PluginSDK2-API.md)
- [Format paket plugin](./PluginSDK2-Packages.md)
- [Mengembangkan halaman XAML](./PluginSDK2-Xaml.md)
