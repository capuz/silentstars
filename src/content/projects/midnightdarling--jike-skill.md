---
repo: "MidnightDarling/jike-skill"
name: "jike-skill"
description: "Jike (即刻) social network client for humans and AI agents — QR login, feed, posts, comments, search, full history export to Markdown. Claude Code skill + standalone scripts."
readmeQualityOk: true
url: "https://github.com/MidnightDarling/jike-skill"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["api-client", "claude-code", "claude-code-skill", "export", "jike", "markdown", "python", "social-media"]
stars: 18
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-02-01T11:30:45Z"
lastCommitAt: "2026-12-21T11:05:16Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 31
maintainers: ["MidnightDarling", "codex"]
openGraphImageUrl: "https://opengraph.githubassets.com/b6d4e1edd6823fc3ea315e022f052a64fc9a497d33e917c404a8f634f2697f6b/MidnightDarling/jike-skill"
---

# <img src="https://raw.githubusercontent.com/MidnightDarling/jike-skill/HEAD/assets/app-icon.png" alt="Jike Icon" width="40" align="center"> jike-skill

Jike (即刻) client for humans and AI agents — **Google Antigravity**, **Claude Code**, **Codex**, and Python CLI/SDK.
QR login (browser HTML or terminal ASCII), full feed/post/comment/search/relation API, and one-command resumable export of your entire Jike history to Markdown.

即刻社交网络客户端 — 给人用，也给 AI Agent（**Google Antigravity** / **Claude Code** / **Codex**）用。
支持浏览器 HTML 与终端 ASCII 双通道扫码登录、完整时间线/发帖/评论/搜索/关注关系 API，以及一行命令断点续传导出全部即刻历史。

**Current version**: `0.5.1` — see [CHANGELOG.md](https://github.com/MidnightDarling/jike-skill/blob/HEAD/CHANGELOG.md) for details.

---

## Install / 安装

### Python CLI & SDK (Python 3.10+)

```bash
pip install jike-skill            # core (requires requests>=2.31,<3)
pip install "jike-skill[qr]"      # + browser HTML & terminal ASCII QR (qrcode>=7.4,<9; Pillow>=13.0 on Python 3.11+)
```
