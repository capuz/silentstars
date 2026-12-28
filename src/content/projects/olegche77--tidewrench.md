---
repo: "OlegChe77/tidewrench"
name: "tidewrench"
description: "Small Windows tool: PC health check, safe cleanup, disk map, startup manager, hardware sensors"
readmeQualityOk: true
url: "https://github.com/OlegChe77/tidewrench"
language: "C#"
languages: ["C#"]
languagePcts: [98]
stars: 15
forks: 3
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-19T05:42:08Z"
lastCommitAt: "2026-12-28T07:56:12Z"
lastReleaseAt: "2026-12-28T07:58:31Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 23
maintainers: ["OlegChe77"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a4431e74248058fe4f0a5111a29f743d1a5cb30f2e1c0667558257a7139adf9/OlegChe77/tidewrench"
---

# Tidewrench

A small Windows program for ordinary people: check how healthy your PC is, clean it safely, see what fills the disk, find big files and duplicates, and tame startup programs. No installer, no account, no telemetry (the only network requests are the update check and the driver search). The interface is in English and Russian (switch in the sidebar).

## What it does

- **Overview**: live CPU and memory chart, an overall score from 0 to 100, and a short list of what to fix.
- **Cleanup**: temporary files, browser cache, thumbnails, error dumps and more. Only known safe locations are touched; your documents, photos, passwords and bookmarks are not. Files you remove by hand (large files, duplicates, tidy-up) go to the Recycle Bin, with an Undo bar.
- **Programs**: the list of installed programs and Store apps with size and install date. **Remove** runs the program's own uninstaller and then looks for leftovers (folders, shortcuts, startup entries, services, scheduled tasks, registry keys): only what surely belongs to the program is ticked, files go to the Recycle Bin, a `.reg` backup is saved before registry keys and services are removed.
