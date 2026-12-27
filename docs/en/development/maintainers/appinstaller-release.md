---
title: "Release channels and application updates"
description: "Snap Hutao Extended distributes stable packages through R2, with backup downloads on GitHub Releases."
order: 2
---

# Release channels and application updates

Snap Hutao Extended distributes stable packages through R2, with backup downloads on [GitHub Releases](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Static/releases/latest).

## Installation artifacts

Windows checks the package identity, publisher, signature and version when applying an update. Verify the following values for stable releases.

- `Identity Name="Snap.Hutao.Extended"`
- `Publisher="CN=SnapHutaoExtended, OU=SnapHutaoExtended Windows, O=Dakang233"`
- [App Installer](https://static-hutao.dakang233.com/_assets/Snap.Hutao.Extended.appinstaller)
- `Snap.Hutao.Extended_<version>_x64.msix`
- `Snap.Hutao.Extended.Deployment_<version>_x64.exe`

## Publishing workflow

Publish and verify the signed, versioned files and their dependencies before updating the installer descriptor and version feeds. Keep CI staging output separate from published files. Test fresh installation, upgrades and database retention in an isolated environment.


## Source

- [`publish.cake`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/publish.cake)
- [Snap.Hutao.Extended.Deployment](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Deployment)

## Original design and validation records

- [`appinstaller-release.md`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/62fd33d7128a591ffdc45f403b630a6badc4184d/docs/appinstaller-release.md)

## See also

- [Maintainer guides](./index.md)
