---
repo: "hamzakarkich/VJexa"
name: "VJexa"
description: "Modern multi-layer live VJ video & image performance software for Windows. Trigger clips across decks, mix layers with blend modes and crossfades, control audio, and output fullscreen to secondary monitors."
readmeQualityOk: true
url: "https://github.com/hamzakarkich/VJexa"
homepage: "https://vjexa.pages.dev"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [53, 45]
topics: ["desktop-app", "live-performance", "live-visuals", "media-player", "multi-layer", "projection-mapping", "stage-visuals", "video-mixer", "visual-performance", "vj"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 7
recentReleases: 1
createdAt: "2026-12-22T19:14:39Z"
lastCommitAt: "2026-12-28T14:30:45Z"
lastReleaseAt: "2026-12-24T10:06:30Z"
status: "newborn"
tags: ["hidden_gem", "funded"]
healthScore: 80
undervaluedScore: 53
maintainers: ["github-actions[bot]", "xnexvpu", "amberwilley"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1507623791/9c5a5f2b-ccb6-4232-9702-c25e4f918ca9"
fundingLinks: ["KO_FI:https://ko-fi.com/hamzakarkich"]
---

**Current version:** `0.2.2` (Pre-1.0 development release)

VJexa is a free, open-source multi-layer live visual performance (VJ) application for Windows built with **React 19**, **TypeScript**, **Vite 6**, **Tailwind CSS v4**, **Tauri v2**, and a **native Rust + Direct3D 11 engine**.

> **Media Engine Status:** VJexa `0.2.2` defaults to the **always-on Native Direct3D 11 engine** on Windows (`d3d11va-mf` zero-copy GPU video decoding with per-file FFmpeg fallback, pure-Rust `hap`/`image` decoding, WASAPI native audio via `cpal` + `symphonia`, DirectWrite text, instanced GPU visualizers, and multi-slice mapping). Output Screen 2 parks cleanly for instant Show/Hide reuse, and Screen 1 supports a native DXGI child HWND preview surface with automatic JPEG Preview Mirror fallback. Unsupported layers (camera, animated `.gif`, URL-only streams) or non-Windows/browser builds transparently fall back to **WebView2 WebGL / Canvas2D**. See [Known Limitations](#known-limitations).

---
