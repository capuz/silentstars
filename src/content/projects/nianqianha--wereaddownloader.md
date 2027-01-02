---
repo: "nianqianha/WeReadDownloader"
name: "WeReadDownloader"
description: "Export books from WeRead (微信读书) as EPUB, with annotations and thoughts fully preserved and resumable downloads. For personal study and research only; use at your own risk."
originalDescription: "把微信读书里的书导出成 EPUB，注释和想法完整保留，可断点续传。仅供个人学习研究，使用风险自负"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/nianqianha/WeReadDownloader"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [58, 41]
topics: ["ebook", "epub", "kindle", "koreader", "weread", "pyinstaller", "python", "windows"]
stars: 62
forks: 5
openIssues: 0
closedIssues: 44
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-13T06:28:05Z"
lastCommitAt: "2027-01-02T10:41:02Z"
lastReleaseAt: "2026-12-16T05:45:08Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 41
maintainers: ["nianqianha", "Wu-Wh0", "n0rm1n"]
openGraphImageUrl: "https://opengraph.githubassets.com/56374331898e86147b71fc8ac8bd678370a7b4daaa1f498675b82f419e1ec384/nianqianha/WeReadDownloader"
---

# WeReadDownloader

Export books from WeRead as EPUB. Body text is fetched chapter by chapter with resumable downloads. Highlights stay in the body, while notes and thoughts are collected into an appendix at the end of the book in the way you choose. You can queue multiple books for download at once.

The Windows desktop program consists of a Rust graphical interface and a separate Worker process.

> Exported content is copyrighted by the original authors and publishers. Please use it only for your own reading. See the [Disclaimer](#免责声明) for details.

---

## Download and Installation

Windows 10 / 11 64-bit. Go to [Releases](https://github.com/nianqianha/WeReadDownloader/blob/HEAD/../../releases) to download `WeReadDownloader-Setup.exe`, and close any running download tasks before installing. The installer provides both the graphical interface and the download component. The default install location is `C:\Program Files\WeReadDownloader`. To install for the current user only, launch the installer with `/CURRENTUSER`; the default location is then `%LOCALAPPDATA%\Programs\WeReadDownloader`.
