---
repo: "monabji/Loom"
name: "Loom"
description: "Loom is a local-first LaTeX research workspace with AI agents, references, PDF preview, Git and version history."
readmeQualityOk: true
url: "https://github.com/monabji/Loom"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
topics: ["academic-writing", "ai-agents", "codex", "electron", "git", "latex", "opencode", "pdf", "research", "solidjs"]
stars: 7
forks: 1
openIssues: 8
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-11-02T19:09:53Z"
lastCommitAt: "2026-12-16T14:41:37Z"
lastReleaseAt: "2026-12-08T14:05:47Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 49
maintainers: ["monabji"]
openGraphImageUrl: "https://opengraph.githubassets.com/ea98fb22d909c0e3cee83ce8b872360abaf28279cf43f23253af9086ac742e57/monabji/Loom"
discussionCount: 0
---

Loom is a desktop editor for writing LaTeX papers. Edit your text on the left and see the PDF on the right. Your paper stays in a folder on your computer. You can open the same files in another editor at any time.

**[Download Loom for Linux](https://github.com/monabji/Loom/releases/latest)** · [What’s new](https://github.com/monabji/Loom/blob/HEAD/CHANGELOG.md) · [Get help](https://github.com/monabji/Loom/blob/HEAD/SUPPORT.md)

## Try Loom

The download is for **Linux on x86_64**. Loom has been tested on Omarchy but not on Windows or macOS.

To preview a PDF, install LaTeX on your computer. You’ll need `latexmk` and a compiler such as `pdflatex`. Both are available in TeX Live. You don’t need a Loom account or an AI assistant.

1. Save the `.AppImage` file and its matching `.sha256` file from the [latest release](https://github.com/monabji/Loom/releases/latest) in the same folder.
2. Open a terminal in that folder. These commands check the download and start Loom. Set `version` to match the file you downloaded.

   ```sh
   version=0.3.0
   sha256sum -c "Loom-$version.AppImage.sha256" &&
     chmod +x "Loom-$version.AppImage" &&
     "./Loom-$version.AppImage"
   ```
