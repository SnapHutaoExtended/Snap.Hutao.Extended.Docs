---
title: "Build and verify the client"
order: 1
comment: false
---

# Build and verify the client

Install the .NET 11 SDK, Windows SDK and Visual Studio desktop C++ tools on Windows x64. Run the commands below from the root of the [client repository](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended).

Open the [main solution](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/src/Snap.Hutao.Extended/Snap.Hutao.Extended.slnx) in Visual Studio. The client and database projects share an [in-tree source generator](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.SourceGeneration). Projects and managed namespaces use the `Snap.Hutao.Extended` prefix. Existing database identifiers, native DLL names, WinRT plugin contracts and service names remain compatible.

## Build and test

```powershell
dotnet tool restore
dotnet cake --publishAot=false
dotnet test src/Snap.Hutao.Extended/Snap.Hutao.Extended.Test -c Release
dotnet run --project src/Snap.Hutao.Extended/Snap.Hutao.Extended.Database.Schema -c Release -p:SkipDatabaseGeneration=true -- . --verify
```

Local Cake builds skip release signing. For a signed release, use the channels listed in the [installation guide](/en/quick-start).

## Before packaging

Set `$publishDir` to the published output directory. This command checks resources and runtime files in ReadyToRun builds. For Native AOT, replace `R2R` with `NativeAOT`.

```powershell
./scripts/Test-PackageRuntime.ps1 -PublishDirectory $publishDir -RuntimeKind R2R
```

To regenerate the icons, install Pillow first. The script adds the EXTENDED label to the original unlettered artwork. Use `--font` to select a font.

```powershell
python scripts/Export-ExtendedIcons.py
```

## Local assets for debugging

A trusted mirror on the same machine or LAN can serve verified packages, metadata, first-run ZIP archives and images at their original paths. Before starting a Debug build, set `HUTAO_DEV_ASSET_ORIGIN` to an HTTP or HTTPS origin with a loopback or private IPv4 address. An optional port is allowed. Omit credentials, subdirectories, query parameters and fragments.

Serve public assets directly for `GET` and `HEAD` requests without redirects. Release builds omit the mirror feature and continue to use R2 and GitHub.

[Source repositories](/en/development/repositories) · [Installer](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Deployment) · [Technology and acknowledgments](/en/development/credits) · [Installation and updates](/en/quick-start)
