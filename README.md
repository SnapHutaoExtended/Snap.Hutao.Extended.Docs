# Snap.Hutao.Extended.Docs

The [documentation site](https://hutao.dakang233.com/docs/) covers Snap.Hutao.Extended. It builds on [Snap Hutao Remastered Docs](https://github.com/SnapHutaoRemasteringProject/Snap.Hutao.Remastered.Docs). The upstream terms and privacy notices are preserved with attribution. The client uses language-neutral links for [terms](https://hutao.dakang233.com/docs/statements/tos.html), [privacy](https://hutao.dakang233.com/docs/statements/privacy-notice.html) and [feedback](https://hutao.dakang233.com/docs/statements/bug-report.html).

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
    The server will start, and you can access the local documentation by opening your browser and navigating to `http://localhost:5173/docs/`. The site will automatically update as you make changes to the source files.

## Publishing

Run `pnpm run docs:build` and deploy the contents of `docs/dist/` under `wwwroot/docs/` in the Extended server. The site uses the `/docs/` base path. The server handles language redirects and extensionless URLs. Download links use its Extended installer feed.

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
