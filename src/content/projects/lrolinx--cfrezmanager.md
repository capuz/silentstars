---
repo: "LRolinx/CFRezManager"
name: "CFRezManager"
description: "CrossFire REZ file manager that supports previews of most file types, as well as unpacking and packing REZ files | [CrossFire REZ File Manager—supports previews for most file types, as well as the unpacking and packing of REZ files.]"
originalDescription: "穿越火线(CrossFire)REZ文件管理器，支持大部分文件的预览，REZ解包封包 |  [CrossFire REZ File Manager—supports previews for most file types, as well as the unpacking and packing of REZ files.]"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/LRolinx/CFRezManager"
language: "C#"
languages: ["C#"]
languagePcts: [98]
topics: ["cf", "crossfire", "pack", "rez", "csharp", "lta", "ltb", "lzma", "view", "wpf"]
stars: 65
forks: 12
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-13T13:32:21Z"
lastCommitAt: "2026-12-22T12:58:35Z"
lastReleaseAt: "2026-05-14T15:27:42Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 87
undervaluedScore: 40
maintainers: ["LRolinx"]
openGraphImageUrl: "https://opengraph.githubassets.com/f589062df3ee5d098d11a66648cd7c487438b80cbdaa998087c8d0ea7d6cfb42/LRolinx/CFRezManager"
fundingLinks: ["CUSTOM:https://lrolinx.github.io/sponsor/"]
---

# CF Rez Manager

[English](https://github.com/LRolinx/CFRezManager/blob/HEAD/README.en.md) · [Download Windows x64 version](https://github.com/LRolinx/CFRezManager/releases/latest)

CF Rez Manager is used to browse, search, unpack, and repack LithTech / CrossFire REZ resource packs. It can also open loose files in an already unpacked directory directly.

## Features

- Search resources across packs, preview images and SPR animations, and play audio and individual tracks from FMOD BANK files.
- View CFT tables and export them to XLSX, extract original files, or convert supported textures to PNG.
- Preview 3D models and maps, and export OBJ models, materials, and usable textures.
- When previewing LTB files, the program searches for textures across REZ packs in the background. Switching models reuses the configuration index of the current resource tree, recently decoded images, and texture matching results for the 64 most recent in-pack models. Clicking the 'Texture' button at the top or the pack name lets you switch the model's appearance, arm texture, and the source of same-named resources. Repeatedly switching sources reuses texture lists that were already compared.
