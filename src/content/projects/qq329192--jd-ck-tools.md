---
repo: "qq329192/jd-ck-tools"
name: "jd-ck-tools"
description: "JD CK toolkit: VPN capturer / LSP plugin / Qinglong pusher, APKs and auto-update"
originalDescription: "京东 CK 工具集：VPN 抓取器 / LSP 插件 / 青龙推送器，APK 与自动更新"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/qq329192/jd-ck-tools"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 44
forks: 4
openIssues: 5
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-26T07:43:05Z"
lastCommitAt: "2026-12-29T05:33:37Z"
lastReleaseAt: "2026-12-02T03:21:28Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 69
undervaluedScore: 33
maintainers: ["qq329192"]
openGraphImageUrl: "https://opengraph.githubassets.com/4ab5bbb07328773fd1b9d192cfc677a1cedc4ccd4397fc34ce0220bd06c2a628/qq329192/jd-ck-tools"
---

**Three companion JD Cookie tools · all-in-one `提取 ▸ 校验 ▸ 上传青龙`**

---

## 📦 Included Apps

| App | App name | Tag prefix | Description |
|---|---|---|---|
| **JdCookieLsp** | Doudou Guanjia | `lsp-v*` | LSPosed plugin. Injects into the JD process to read CookieStore (both root LSPosed and non-root LSPatch frameworks). Supports multiple accounts, home-screen widgets, automatic device fingerprint collection, Daidai panel and Qinglong, CK failure self-healing and recovery from logouts. Starting with v1.57, scripts are delivered from an online encrypted repository (`.jds` ciphertext), downloaded by category within the app; no plaintext is stored on disk. |
| **JdCkCapture** | JD CK Capturer | `capture-v*` | VPN capturer. Based on hev-socks5-tunnel and a local CA to decrypt JD traffic. Automatically extracts `pt_key`/`pt_pin` from WebView requests and writes them to the Qinglong panel, and can also copy them with one tap. **No root required**. |
| **JdQlPush** | Qinglong Pusher | `push-v*` | Manually submits and verifies CK and pushes it to the Qinglong panel, with failure detection. |
