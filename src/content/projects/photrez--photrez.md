---
repo: "photrez/photrez"
name: "photrez"
description: "A fast, lightweight image editor for everyday work."
readmeQualityOk: true
url: "https://github.com/photrez/photrez"
homepage: "https://photrez.github.io/"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["desktop-app", "image-editor", "rust", "graphics-editor", "open-source", "photo-editor", "print"]
stars: 14
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-23T05:22:27Z"
lastCommitAt: "2026-12-27T15:29:04Z"
lastReleaseAt: "2026-08-06T11:33:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 51
maintainers: ["rahmanqolbi", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8b68051a407e6ef23271aab262ff858314bcd85d28f25c6d29c8240467d056b8/photrez/photrez"
---

Raster layers, selections, transforms, text, shapes, print and export in one Rust application.<br>
  No embedded browser, no account, no telemetry.

## What this is

Photrez is a local-first image editor written in Rust. GPUI draws the window, menus, canvas and panels. The `photrez-core` engine owns the document, pixels and history. The two parts share one process, so the UI projects core state and never becomes a second document authority.

It opens layered `.ptz` projects and common raster images (PNG, JPEG, WebP, BMP), saves `.ptz` projects or flat images, and exports PNG, JPEG or WebP files. Photrez ships in 15 UI languages and runs with Direct3D 11 GPU viewport acceleration on Windows (with automatic CPU fallback) and exact CPU compositing on macOS and Linux.

## Features

## Screenshots

The screenshots come from the native GPUI build, not from the archived predecessor.

## Install

Portable archives are published from the [releases page](https://github.com/photrez/photrez/releases):
