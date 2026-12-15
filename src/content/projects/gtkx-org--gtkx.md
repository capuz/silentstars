---
repo: "gtkx-org/gtkx"
name: "gtkx"
description: "The React framework for Linux. Build native apps with React, TypeScript, and Adwaita widgets."
readmeQualityOk: true
url: "https://github.com/gtkx-org/gtkx"
homepage: "https://gtkx.dev/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
topics: ["gtk4", "linux", "native", "nodejs", "react", "typescript", "libadwaita"]
stars: 495
forks: 17
openIssues: 38
closedIssues: 681
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2025-04-17T16:10:30Z"
lastCommitAt: "2026-12-15T14:54:41Z"
lastReleaseAt: "2025-11-28T06:58:19Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 99
undervaluedScore: 37
maintainers: ["eugeniodepalo", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/fd0b430bf611687da0e494cb7b311422f365d1f5532a6db6140fbfa525b18187/gtkx-org/gtkx"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/gtkx"]
discussionCount: 7
---

The React framework for Linux<br />
  Adwaita and GTK 4 widgets, TypeScript, and Node.js.

GTKX brings the workflow of modern web development to native GTK and Adwaita apps: declarative UI with React, a dev server with Fast Refresh, native UI tests in Vitest, and Flatpak, Debian, RPM, and AppImage packaging. [Why GTKX](https://gtkx.dev/guide/why-gtkx) explains the approach, and [Comparisons](https://gtkx.dev/guide/why-gtkx#comparisons) sets it against GJS, node-gtk, React Native, gtk4-rs and Relm4, and Electron and Tauri.

## Start an app

GTKX 2.4 is the current stable release. To move a 1.x project, follow [Upgrading to 2.0](https://gtkx.dev/guide/upgrading-to-2); the [1.x documentation](https://gtkx.dev/v1/guide/getting-started) stays online.

GTKX 2.4 requires Linux, Node.js 26.7 or later, GTK 4.20 or later, libadwaita 1.8 or later, and native development libraries. Follow [Getting Started](https://gtkx.dev/guide/getting-started) to install and check them before scaffolding:

```sh
npm create gtkx@latest my-app
cd my-app
npm run dev
```
