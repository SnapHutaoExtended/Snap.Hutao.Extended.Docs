# Snap.Hutao.Extended.Docs

The [documentation site](https://docs.hutao.dakang233.com/) covers Snap Hutao Unofficial Extended (HutaoUE), shown as Snap Hutao Extended in English and 胡桃延续版 in Simplified Chinese. It builds on [Snap Hutao Remastered Docs](https://github.com/SnapHutaoRemasteringProject/Snap.Hutao.Remastered.Docs). The upstream terms and privacy notices are preserved with attribution. The client uses language-neutral links for [terms](https://docs.hutao.dakang233.com/statements/tos.html), [privacy](https://docs.hutao.dakang233.com/statements/privacy-notice.html) and [feedback](https://docs.hutao.dakang233.com/statements/bug-report.html).

## Windows downloads

The download page reads the installation feed from R2. The [GitHub Releases link](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Static/releases/latest) also works while the feed is unavailable. When publishing a mirrored build, update the release tag, signed installer filename and SHA-256 in `docs/.vitepress/theme/components/DownloadPage.vue` after comparing the two published files. The direct mirror button appears only for the matching file. Run `corepack pnpm lint` and `corepack pnpm docs:build` before publishing the output to the Pages repository.

## Release notes

Use the 2.0.2 entry in each language's update log as the style reference. Begin with the version and `Release`, then a brief summary. Group changes under 🎉, ✨ and 🔨 with matching localized labels on each bullet. Omit empty groups. Put upgrade or backup advice in the usage notes. Link to the full changelog.

Keep `statements/latest.md` and the newest entry in `statements/update-log.md` in sync across all six languages. Only the newest version has the latest badge. Keep existing heading IDs when reformatting the history. The GitHub announcement uses the same change list, followed by installation and signature details.

## How to Run Locally

### Initial Setup

Before you begin, ensure you have the following installed:

*   **Node.js**: [Download the latest LTS version](https://nodejs.org/en/download/)
*   **Git**: [Download Git](https://git-scm.com/downloads/) or use a client like [GitHub Desktop](https://desktop.github.com/).

Once the prerequisites are met, follow these steps:

1.  **Clone the Repository:**
    Open your terminal or command prompt and run the following command to clone this project to your local machine:
    ```bash
    git clone https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Docs.git
    ```
    You can also click the "Code" button on the GitHub page and select any option you prefer to clone the repository.

2.  **Navigate to the Project Directory:**
    ```bash
    cd Snap.Hutao.Extended.Docs
    ```

3.  **Install Dependencies:**
    We use `pnpm` for package management. Run the following command to install all necessary dependencies:
    ```bash
    pnpm install
    ```
If you are using Visual Studio, you can do all these steps by click the "Code" button on the GitHub page and select "Open with Visual Studio". After opening the project, you can do any bash commands in the integrated terminal.

### Running the Local Server

After the setup is complete, you can start the local development server:

1.  **Start the Server:**
    In the project's root directory, run:
    ```bash
    pnpm run docs:dev
    ```
2.  **View the Documentation:**
    The server will start, and you can access the local documentation by opening your browser and navigating to `http://localhost:5173/`. The site will automatically update as you make changes to the source files.

## Publishing

Run `pnpm run docs:build`. Publish only the generated `docs/dist/` tree including `CNAME` and `.nojekyll` to the root of the `main` branch of [the public Pages repository](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Pages). The build emits language-neutral HTML entry points for desktop links. The download widget reads the [installer manifest](https://static-hutao.dakang233.com/patch/installer.json) directly from R2. The private source tree and its Git history stay outside the Pages repository.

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
