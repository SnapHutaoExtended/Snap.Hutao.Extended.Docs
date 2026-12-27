---
category: [Open Source, Development]
tag: ["Development", "GitHub"]
icon: iconfont icon-code
order: 3
description: Snap Hutao Extended is developed using C# and the .NET framework for both the desktop client and server. We greatly appreciate feedback from the open-source community, and if you're willing to contribute your code, please refer to the instructions in this document.
banner: https://opengraph.snapgenshin.cn/generate?url=https://hut.ao/en/development/contribute.html
---

# Contribute Your Code

Snap Hutao Extended is developed using `C#` and the `.NET Framework` for both the desktop client and server. We greatly appreciate feedback from the open-source community. If you are willing to contribute your code, please read the following guidelines.

The Snap Hutao Extended source repositories are private. You need GitHub access to follow source links, clone a repository or submit changes.

You can find all [unsolved opened issues](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/issues) on GitHub.

## <HopeIcon icon="iconfont icon-visual-studio" size="1.5rem" color="rgb(193,142,241)" /> Setup Snap Hutao Extended Project
For more contribution details, please refer to [CONTRIBUTING.md](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/CONTRIBUTING.md) on GitHub.
This guide is not mandatory; you can adjust it according to your personal habits for different situations.
1.  Download and install [Visual Studio 2026](https://visualstudio.microsoft.com/downloads/)
    - You need to install the following components:
      - `.NET desktop development`
      - `Desktop development with C++`
      - `Windows application development`
2.  Use Git to clone the project repository: `git clone git@github.com:SnapHutaoExtended/Snap.Hutao.Extended.git`.
3. You can start a development branch from `main`.
4.  Open the project solution (Solution) with Visual Studio using the corresponding `src/Snap.Hutao.Extended/Snap.Hutao.Extended.slnx` file, and you can start developing.

## <HopeIcon icon="iconfont icon-debug" size="1.5rem" color="rgb(73,156,84)" /> Enable Debug

1. Download and install [Sysinternals Suite](https://www.microsoft.com/store/productid/9P7KNL5RWT25) from the Microsoft Store or download it from the [Microsoft website](https://learn.microsoft.com/en-us/sysinternals/downloads/sysinternals-suite).
2. Locate and run the `DebugView` program (either in the Start menu or in the unzipped files).
3. Launch the Snap Hutao Extended main program.
4. Observe the debug information output by `DebugView`.

## <HopeIcon icon="iconfont icon-pull-request" size="1.5rem" color="rgb(130,80,223)"/> Start Pull Request

- Confirm the target branch with a maintainer before opening a pull request.
- If your code is related to an existing issue, please use [keywords](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/using-keywords-in-issues-and-pull-requests) to link your PR to the relevant issue. This will automatically close the issue when the PR is merged into the `main` branch.

## <HopeIcon icon="iconfont icon-build-package" size="1.5rem" color="rgb(254,189,105)" /> Test Binary Package

Check the branch and commit used for each build in the [Alpha workflow](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/actions/workflows/alpha.yml). Test builds and stable packages follow separate release processes. For a stable installation, verify the publisher and certificate using the [installation guide](../quick-start.md).
