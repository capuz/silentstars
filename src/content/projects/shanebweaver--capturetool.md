---
repo: "shanebweaver/CaptureTool"
name: "CaptureTool"
description: "Media capture utility for Windows"
readmeQualityOk: true
url: "https://github.com/shanebweaver/CaptureTool"
homepage: "https://apps.microsoft.com/detail/9n7w6j13c4w0"
language: "C#"
languages: ["C#"]
languagePcts: [99]
topics: ["app", "csharp", "desktop", "dotnet", "winappsdk", "windows", "winui"]
stars: 5
forks: 1
openIssues: 8
closedIssues: 155
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-03-25T00:29:49Z"
lastCommitAt: "2026-12-04T20:24:13Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 95
undervaluedScore: 74
maintainers: ["shanebweaver", "dependabot[bot]", "azchohfi"]
openGraphImageUrl: "https://opengraph.githubassets.com/6f07ee3a3657f4fcd09e1348c7f3b96b9d8884d15ef48061a65ab3d6c05e1a4a/shanebweaver/CaptureTool"
---

# Capture Tool

Capture, edit, and share screenshots—fast.

Capture Tool is a lightweight and efficient screen capture utility designed for Windows. Whether you're grabbing a quick screenshot or preparing an image for sharing, Capture Tool helps you get it done with ease.

Developed by Shane Weaver

```
winget install 9N7W6J13C4W0 --source msstore
```

## Website

The static website lives in [`site/`](https://github.com/shanebweaver/CaptureTool/blob/HEAD/site/) and is published at
[www.shanebweaver.com/CaptureTool/](https://www.shanebweaver.com/CaptureTool/).
It uses plain HTML, CSS, and native web components for the theme selector and
screenshot viewer. There are no packages to install or build steps. Content,
download links, and links to full-size screenshots work without JavaScript.
The Auto/Light/Dark selector shares the personal site's `shane-theme` preference.
The styles keep a local copy of the personal site's color and typography tokens
so deployment does not depend on loading its CSS.

Website images in `site/assets/` are copies of the repository's Store screenshots
and application icon. Update them alongside future app screenshot refreshes.
