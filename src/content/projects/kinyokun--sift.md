---
repo: "kinyokun/sift"
name: "sift"
description: "Fast photo culling for JPEG, HEIF, RAW & Apple Photos: instant flipping from embedded previews, eye close-up, camera AF points, filmstrip, Pro EXIF, tags, looks, bursts & Live Photos. macOS · Windows · iOS · Android."
originalDescription: "Fast photo culling for JPEG, HEIF, RAW & Apple Photos: instant flipping from embedded previews, eye close-up, camera AF points, filmstrip, Pro EXIF, tags, looks, bursts & Live Photos. macOS · Windows · iOS · Android."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/kinyokun/sift"
homepage: "https://github.com/kinyokun/sift/releases/latest"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [52, 32]
topics: ["canon", "image-viewer", "lut", "macos", "nikon", "photo-culling", "photography", "raw", "raw-photos", "react"]
stars: 40
forks: 4
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-12T15:12:31Z"
lastCommitAt: "2026-12-14T10:04:07Z"
lastReleaseAt: "2026-11-18T17:35:54Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 89
undervaluedScore: 48
maintainers: ["kinyokun", "sy264115809"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1455464783/4fec9a67-8b6f-4f02-b618-135f7c6a8986"
fundingLinks: ["CUSTOM:https://afdian.com/a/kinyo"]
---

# Sift

**快速选片，翻页不等解码。**

打开一个文件夹，翻看、标记、打星、套滤镜、导出。JPEG、HEIF 和各家 RAW 都行，<br>
RAW 直接用相机写在文件里的预览图，所以按一下就是下一张。

[**下载 macOS / Windows 版**](https://github.com/kinyokun/sift/releases/latest) · [工作台](#专业工作台命令面板与快速检查器) · [苹果照片](#原生接入苹果照片macos) · [功能](#翻页不等解码) · [性能](#性能) · [English](https://github.com/kinyokun/sift/blob/HEAD/README.en.md)

## Pro Workbench, Command Palette & Quick Inspector

A brand-new Apple-native Liquid Glass interface with **Auto / Light / Dark** themes that switch live. On desktop, the left sidebar is collapsible and resizable (180–360 px; double-click the edge to reset, `⌘\` / `Ctrl+\` to toggle). It centralizes the culling progress percentage, mark counts, **precise multi-select star-rating filters** (e.g. checking both `4★` and `5★`), HDR, tags, and quick EXIF filters by file type / focal length / camera body / lens. The top bar includes instant filename search (`⌘F` / `Ctrl+F`), a **original ratio / square fill** grid toggle, a bar of active filter tags that can each be closed, and a hover quick-culling overlay.
