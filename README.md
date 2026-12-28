# Snap.Hutao.Extended.Docs

This is the public source for the [Snap Hutao Extended documentation](https://docs.hutao.dakang233.com/en/). The project’s full name is Snap Hutao Unofficial Extended (HutaoUE), or 胡桃非官方延续版 in Chinese.

[Source repositories](https://docs.hutao.dakang233.com/en/development/repositories) · [中文源码索引](https://docs.hutao.dakang233.com/zh/development/repositories) · [Windows client](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended) · [Report a documentation issue](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Docs/issues) · [Published site files](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Pages)

Edit the relevant Markdown in `docs/<locale>/` and open a pull request against `main` here. Shared navigation and components live in `docs/.vitepress/`. The client opens the language-neutral [terms](https://docs.hutao.dakang233.com/statements/tos.html), [privacy notice](https://docs.hutao.dakang233.com/statements/privacy-notice.html) and [feedback guide](https://docs.hutao.dakang233.com/statements/bug-report.html).

The site builds on [Snap Hutao Remastered Docs](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Docs/tree/df20605668a2c3f9e89074eba45ef3bff2029775). Upstream terms, privacy notices and attribution are preserved. See the [license](LICENSE).

## Engineering handbook

The [engineering handbook in Simplified Chinese](docs/zh/development/engineering/index.md) covers the organization’s projects, agent coordination, validation, releases and maintenance.

## Windows downloads

The download page reads the [installation feed](https://static-hutao.dakang233.com/patch/installer.json) from R2. The [GitHub Releases link](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Static/releases/latest) also works while the feed is unavailable. When publishing a mirrored build, update the release tag, signed installer filename and SHA-256 in `docs/.vitepress/theme/components/DownloadPage.vue` after comparing the two published files. The direct mirror button appears only for the matching file.

## Release notes

Use the 2.0.2 entry in each language's update log as the style reference. Begin with the version and `Release`, then a brief summary. Group changes under 🎉, ✨ and 🔨 with matching localized labels on each bullet. Omit empty groups. Put upgrade or backup advice in the usage notes. Link to the full changelog.

Keep `statements/latest.md` and the newest entry in `statements/update-log.md` in sync across all six languages. Only the newest version has the latest badge. Keep existing heading IDs when reformatting the history. The GitHub announcement uses the same change list, followed by installation and signature details.

## Preview and build

The commands below were tested with Node.js 22.16 and the pnpm version pinned in [package.json](package.json). Use Corepack or install that version of pnpm directly.

```sh
git clone https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Docs.git
cd Snap.Hutao.Extended.Docs
corepack pnpm install --frozen-lockfile
corepack pnpm docs:dev
```

Open the address printed by VitePress. After editing, stop the preview and check the production build.

```sh
corepack pnpm lint
corepack pnpm docs:build
```

## Publishing

Publish only the generated `docs/dist/` tree, including `CNAME` and `.nojekyll`, to the root of the [Pages repository’s main branch](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Pages/tree/main). Keep source edits and their history here. The [build workflow](.github/workflows/deploy-docs.yml) produces a downloadable artifact. Publishing that build to Pages is a separate step.

## Localization and catalog generation

`docs/zh` and `docs/tw` are independently maintained translations. Builds, previews,
and deployment never copy Simplified Chinese pages to Traditional Chinese or run
mechanical Simplified-to-Traditional conversion. For future updates, prepare
Traditional Chinese translations with AI assistance, then review them against the
application's `zh-Hant` terminology before committing.

The `docs:dev`, `docs:clean-dev`, and `docs:build` scripts regenerate only the
catalog from each locale's own Markdown titles. Edit localized page titles in
`docs/<locale>/download.md` or `docs/<locale>/index.md`, not in the generated
`catalog-tree.ts`.
