---
repo: "sshd-123/AnimeWwise-Dialogue-mapping-version"
name: "AnimeWwise-Dialogue-mapping-version"
description: "This is a version based on AnimeWwise with added features (dialogue text mapping).这是一个基于AnimeWwise并新增功能（对话文本映射）的版本"
readmeQualityOk: true
url: "https://github.com/sshd-123/AnimeWwise-Dialogue-mapping-version"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["audio", "genshin-impact", "star-rail", "wwise-unpacker", "zenless-zone-zero"]
stars: 17
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 4
createdAt: "2026-08-18T09:07:56Z"
lastCommitAt: "2026-12-19T16:45:33Z"
lastReleaseAt: "2026-11-08T02:16:57Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 74
undervaluedScore: 27
maintainers: ["sshd-123"]
openGraphImageUrl: "https://opengraph.githubassets.com/c925e147cd08dc806522a3ca08f0526e8f3d64efcb0a802a108796c904c77da5/sshd-123/AnimeWwise-Dialogue-mapping-version"
---

# AnimeWwise-Dialogue mapping · by sshd

Extract voice & dialogue audio from **Genshin Impact**, **Honkai: Star Rail**, **Zenless Zone Zero** and **Arknights: Endfield** — with original filenames restored, optional dialogue text (`.txt` next to each clip), and a fully portable Python environment.

**Author:** [@sshd-123](https://github.com/sshd-123) · **Based on** [AnimeWwise](https://github.com/Escartem/AnimeWwise) by [@Escartem](https://github.com/Escartem)

## UI presets

Three interface presets are included. **Classic** is the default and keeps the original Qt look and native QMessageBox prompts. **Blue Archive** is the in-window Qt Widgets restyle. **Blue Archive Electron** opens the Blue Archive interface in a bundled Electron window using `electron/` and `tools/electron/electron.exe`. Switch presets from the tabs directly under the welcome title on the Config page. The selected preset is saved as `ui_preset` in `config.json` (`classic`, `blue_archive`, or `blue_archive_electron`) and restored on the next launch; existing config files without the key stay on Classic.
