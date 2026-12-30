---
headerDepth: 2
category: [Feature, Tutorial]
order: 5
tag: [plugin, extension, plugin center]
comment: false
description: The Plugin Center in Snap Hutao Extended lets you install and manage SDK 2 native plugins, with trust confirmation, activation and settings management, and authorized in-game add-on libraries.
---

# Plugin Center

The Plugin Center is the extensible plugin system in Snap Hutao Extended. It allows users to install and manage SDK 2 native plugins to extend the functionality of the toolbox.
Enabled plugins that have passed trust confirmation activate automatically when the app starts. You can manage them all from the Plugin Center page.

## Installing Plugins

![Plugin Center](/images/202608/plugin-center.webp)

::: tip Plugin Format
Snap Hutao Extended plugin files use the `.hutao` extension and are ZIP archives containing a root `manifest.json`, a native x64 entry, optional resources, and a SHA-256 file inventory. Legacy SDK 1.x packages are not supported by the current Plugin Center; rebuild them with an SDK 2 template.
:::

1. Open Snap Hutao Extended and go to the **Plugin Center** page in the left navigation bar
2. Click **Install Plugin** on the toolbar
3. Select a `.hutao` plugin file in the file picker
4. The app validates the manifest, file digests, and native entry. The trust prompt lists the plugin ID, version, SHA-256, requested capabilities, and any declared game add-on libraries. Installation completes after you confirm trust
5. The plugin then appears in the plugin list. Packages with the `.hutao` extension become enabled after trust confirmation

## Managing Plugins

The Plugin Center displays all installed plugins as cards. Each card contains the following information:

- **Plugin Icon**: Provided by the icon specified by `iconPath` in the package manifest; a default icon is shown if none is specified
- **Plugin Name and Description**: Taken from the `name` and `description` fields in the plugin manifest
- **Version**: The current version of the plugin
- **Author**: The list of plugin authors
- **Status Badge**: A colored label showing whether the plugin is currently **Enabled** or **Disabled**

### Enabling and Disabling Plugins

- Click **Enable** on a plugin card to activate the plugin. The app calls the plugin's `OnEnable()` lifecycle method
- Click **Disable** to deactivate the plugin. The app calls the plugin's `OnDisable()` method and releases its contributions, subscriptions, and session resources
- Switching between enabled and disabled also renames the plugin file extension (`.hutao` ↔ `.hutaodisabled`)
- Leave the plugin workspace unchanged while the plugin is enabled. When you disable and then re-enable it, the host rechecks the hashes of the approved package

### Uninstalling Plugins

1. Click **Uninstall** on a plugin card
2. Confirm the action in the dialog
3. The app disables the plugin first, then deletes the plugin package. Plugin settings and the private `data/` directory are retained by default

### Other Operations

- **Refresh**: Click the refresh button on the toolbar to rescan and reload the plugin directory
- **Open Plugin Directory**: Click the folder button on the toolbar to open the plugin storage directory in File Explorer

## Plugin Settings

If a plugin provides configurable settings, click **Settings** on its card to open the plugin's settings page.

The settings page uses different input controls depending on the setting type:

- **String**: Uses a text input box (TextBox)
- **Integer**: Uses a number input box (NumberBox)
- **Boolean**: Uses a toggle switch (ToggleSwitch)

Each setting has **Save** and **Reset to Default** buttons so you can adjust values and restore defaults. SDK 2 settings support 32-bit integers, booleans, and strings. Fractional values can be represented as strings and validated inside the plugin.

## In-Game DLL Injection

::: important Game add-on libraries require authorization
DLLs that run inside the game are game add-on libraries declared in an SDK 2 manifest. They are loaded only when you launch the game through Snap Hutao Extended and real-time server authorization and artifact validation for ordinary game injection succeed. Installing or enabling a plugin alone does not inject DLLs into the game.
:::

The plugin itself is a native DLL loaded into the Snap Hutao Extended process. If it needs to extend functionality inside the game process, its manifest must declare the `game-libraries` capability and list the packaged native x64 files in `gameLibraries`. Each path must be a unique top-level `inject/*.dll`, and the list can contain at most 16 entries. The host reads only explicitly declared files from approved, enabled, and active plugin packages. It does not scan mutable directories, and package verification detects undeclared files.

Ordinary game injection is off by default and requires a registered Hutao Cloud account that is signed in. After you turn on the injection master switch on the launch page and the server permits it, the host downloads and verifies the injection authorization, lease, hashes, and Authenticode signatures in real time. It loads the signed Island, then loads the game add-on libraries declared by active plugins before resuming the game's main thread. Server policy can disable injection globally, allow it globally, or allow only allowlisted devices. On a normal launch, or when you are offline, the server is unreachable, you are signed out, your device is not authorized, no matching artifact exists for the game version, the protocol has expired, authorization is revoked, or artifact validation fails, the host starts the game normally without loading these add-on libraries.

A plugin declaration only defines what is packaged and eligible to load. It does not expose an interface for selecting arbitrary processes or targets. See [Plugin package format](../development/PluginSDK2-Packages.md) for capabilities and manifest fields, and [Plugin architecture](../development/PluginSDK2-Architecture.md) for the full loading sequence.

## Plugin Development

::: tip Developer Information
SDK 2 uses Windows Runtime contracts to load x64 native plugins. C# publishes native shared libraries through Native AOT, and C++ uses C++/WinRT. The entry exports `HutaoPluginCreate` and connects to the host through `HutaoPluginCreate → IHutaoPlugin → IPluginContext`. The old SDK 1.x managed class library template and `[PluginMain]` attribute do not apply to the current Plugin Center.
:::

Development workflow overview:

1. Prepare .NET 11, the Visual Studio 2026 C++ toolchain, and the unpacked SDK 2 as described in [Create your first plugin](../development/PluginSDK2-GettingStarted.md), then choose the C# Native AOT or C++ template
2. Implement the `IHutaoPlugin` lifecycle. Register settings and initial contributions in `OnLoad`; register views, navigation items, and commands and start session work in `OnEnable`; revoke them in `OnDisable`
3. Author a `schemaVersion: 2` manifest with the native entry, ABI, `minHostVersion`, UI mode, required capabilities, and file inventory. See [Develop XAML pages](../development/PluginSDK2-Xaml.md) for views and threading
4. Build with Native AOT Publish or a C++ Release x64 build, then use the SDK 2 `PluginPack pack` and `verify` commands to create and check the `.hutao` package
5. Use PrototypeHost to verify in-host ABI, pages, settings, and lifecycle. Plugins carrying `gameLibraries` must also have their in-game behavior and coexistence with Island accepted in an authorized production host

For full constraints, examples, and troubleshooting, see the [SDK 2 documentation](../development/PluginSDK2-GettingStarted.md).
