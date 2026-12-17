---
repo: "shraga100/claude-desktop-rtl-patch"
name: "claude-desktop-rtl-patch"
description: "CSS patch for Claude Desktop windows version to enable RTL (right-to-left) support for Hebrew and Arabic"
readmeQualityOk: true
url: "https://github.com/shraga100/claude-desktop-rtl-patch"
homepage: "https://github.com/shraga100/claude-desktop-rtl-patch"
language: "PowerShell"
languages: ["PowerShell", "JavaScript"]
languagePcts: [70, 28]
topics: ["arabic", "claude", "claude-desktop", "hebrew", "patch", "rtl"]
stars: 216
forks: 31
openIssues: 5
closedIssues: 34
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2026-02-26T09:38:05Z"
lastCommitAt: "2026-12-17T23:01:46Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 78
undervaluedScore: 35
maintainers: ["shraga100", "Eng-MohamedHosny", "itamar1443-afk"]
openGraphImageUrl: "https://opengraph.githubassets.com/dc293843cc06f2bb6f3ae925ef3e758fe1f3093ea8f9e35c210d714641f711d7/shraga100/claude-desktop-rtl-patch"
---

# Claude Desktop RTL Patch

**Proper Hebrew & Arabic (right-to-left) support for Claude Desktop on Windows.**

Auto-detects RTL text and aligns direction where it should, without breaking English or code blocks.

[English](https://github.com/shraga100/claude-desktop-rtl-patch/blob/HEAD/README.md) · [עברית](https://github.com/shraga100/claude-desktop-rtl-patch/blob/HEAD/README.he.md)

---

> **Important**
>
> **Update (December 2026): Claude now handles most RTL text itself, so the patch only fixes what is still wrong.**
>
> Claude's own RTL support covers the Chat and Code tabs, your own messages, the input box, chat titles, code and math. The patch no longer touches any of that.
>
> What remains is **Hebrew mixed with English**. Claude picks a direction from the first letter, so a Hebrew sentence that starts with `React` or a link, a list whose first item does, or a table whose first header is `Name`, all come out left-to-right. The patch corrects exactly those blocks. The flipped window layout on RTL systems is also still not fixed natively ([option C](#️-keep-the-layout-ltr-on-hebrewarabic-windows-optional)).
