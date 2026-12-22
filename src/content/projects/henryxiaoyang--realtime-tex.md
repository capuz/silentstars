---
repo: "HenryXiaoYang/realtime-tex"
name: "realtime-tex"
description: "Realtime TeX: re-typesets only the paragraph you edit in ~1 ms with an unmodified LuaTeX. Exact, embeddable."
readmeQualityOk: true
url: "https://github.com/HenryXiaoYang/realtime-tex"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["c-api", "editor", "incremental-compilation", "latex", "library", "live-preview", "lualatex", "luatex", "pdf", "real-time"]
stars: 314
forks: 29
openIssues: 0
closedIssues: 29
watchers: 2
contributors: 10
recentReleases: 10
createdAt: "2026-10-07T11:03:31Z"
lastCommitAt: "2026-12-22T12:45:03Z"
lastReleaseAt: "2026-12-09T01:59:01Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 31
maintainers: ["HenryXiaoYang", "kenny-21342", "dfshfghj"]
openGraphImageUrl: "https://opengraph.githubassets.com/8a47502b2f30ae7e4fc76e4d7f77b89afc1f1910b028e196853e5f7b5cb26b3f/HenryXiaoYang/realtime-tex"
---

# realtime-tex (rtex)

English | [简体中文](https://github.com/HenryXiaoYang/realtime-tex/blob/HEAD/README.zh-CN.md)

**See your LaTeX document update as you type, in about a millisecond, without leaving LuaLaTeX.**

rtex is a library for editors. When you type, it re-typesets only the paragraph you are editing,
using a LuaLaTeX process that has already loaded your preamble, and hands the editor the new
lines to draw. A full compile runs in the background and takes care of what really is global:
page breaks, floats, the table of contents, references and bibliographies.

The result is exactly what LuaLaTeX produces: the same line breaks, the same glyphs, at the
same positions to 1/65536 pt. rtex uses an unmodified LuaTeX from TeX Live, and exported PDFs
are identical to a normal LuaLaTeX build.

```
                         ┌─▶ live engine ──────▶ new lines of that paragraph   (≈ 1 ms)
 keystroke ─▶ rtex ──────┤
                         └─▶ background pass ──▶ whole pages, references, TOC   (seconds, after you pause)
```

The approach follows Clemens Lode, [*Real-Time LuaTeX: Recompiling Large Documents in 1 ms*](https://www.tug.org/tug2026/preprints/lode-realtime.pdf)
(TUG 2026).
