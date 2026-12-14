---
repo: "JhuoW/OpenMathpix"
name: "OpenMathpix"
description: "An open-source alternative to Mathpix Snip Tool. Instantly extract LaTeX, math equations, and text from images and screenshots. | 开源 Mathpix 替代工具，支持公式截图转 LaTeX，请在Releases中下载最新版"
readmeQualityOk: true
url: "https://github.com/JhuoW/OpenMathpix"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [77]
topics: ["latex", "mathpix", "mathpix-ocr", "paddleocr", "paddleocr-vl", "paddlepaddle", "mathpix-alternative", "latex-ocr", "latex-ocr-document-ai", "math-ocr"]
stars: 194
forks: 30
openIssues: 1
closedIssues: 3
watchers: 18
contributors: 1
recentReleases: 7
createdAt: "2026-03-23T12:59:26Z"
lastCommitAt: "2026-12-14T06:43:37Z"
lastReleaseAt: "2026-12-14T06:34:43Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 83
undervaluedScore: 31
maintainers: ["JhuoW"]
openGraphImageUrl: "https://opengraph.githubassets.com/d6dc89d30f5d030afc1d98a89abddc611c895f9c6095cf73f7420d4d8e4818d0/JhuoW/OpenMathpix"
postedAt: "2026-11-05T14:14:14.691Z"
---

Free and open source · Runs fully offline · Fast and accurate

## Features

- 🚀 **New: we have released [screen2tex](https://huggingface.co/wei2hu0/screen2tex-student-104m),
  a brand-new formula recognition model for screenshots that is more powerful and faster.** It is
  already built into OpenMathpix as the default model. See the
  [Technical Report](https://github.com/JhuoW/OpenMathpix/blob/HEAD/TR/technical_report.pdf) for model details.
- **Snip from anything.** PDFs, slides, web pages, videos, scanned notes. Press `Ctrl+Shift+S`, drag
  around a formula, and the LaTeX is already on your clipboard. You can also paste or drop an image.
- **Private by design.** Recognition runs on your CPU. Your screenshots never leave your computer.
- **Three local models.** The default, screen2tex, is fast and accurate on printed formulas and also
  reads handwriting. MFR-1.5 is the smallest download, and TexTeller is for long, multi-line and
  matrix-heavy formulas. Each downloads once with one click and then works offline.
- **Paste-ready output.** Copy as LaTeX, `$…$`, `$$…$$`, `\[…\]`, an `equation` environment, or
  MathML for an editable Microsoft Word equation.
