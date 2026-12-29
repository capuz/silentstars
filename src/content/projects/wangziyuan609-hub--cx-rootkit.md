---
repo: "wangziyuan609-hub/cx_rootkit"
name: "cx_rootkit"
description: "One-flash-ready KernelSU all-in-one package (Vector v2.2 + HMA-OSS oss-179 + FocusCloak 1.1): fixes Xuexitong exam screen recordings turning black when switched to the background, restricted screenshots, and similar compatibility issues (self-written FLAG_SECURE clearing, no Simple Flag Secure). Tested on ColorOS 16 / Android 16."
originalDescription: "一刷即用的 KernelSU 总包（Vector v2.2 + HMA-OSS oss-179 + FocusCloak 1.1）：解决学习通考试录屏切后台变黑、截屏受限等兼容问题（自写 FLAG_SECURE 清除，无 Simple Flag Secure）。实测 ColorOS 16 / Android 16。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/wangziyuan609-hub/cx_rootkit"
language: "Shell"
languages: ["Shell", "Java"]
languagePcts: [54, 37]
topics: ["android", "chaoxing", "exam", "flag-secure", "hma-oss", "kernelsu", "kernelsu-module", "lsposed", "mediaprojection", "rezygisk"]
stars: 14
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-26T16:39:23Z"
lastCommitAt: "2026-12-29T11:37:31Z"
lastReleaseAt: "2026-12-26T17:44:06Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 9
maintainers: ["wangziyuan609-hub"]
openGraphImageUrl: "https://opengraph.githubassets.com/f0041768eb69f2a22dce4227b4f65d6094860ad44791027516fa509cf6863506/wangziyuan609-hub/cx_rootkit"
---

# cx_rootkit · 学习通 Root 总包（已增加输入法）

> Version **v3.2.0** · Repository `wangziyuan609-hub/cx_rootkit` · A KernelSU module ZIP: **Vector v2.2 + HMA-OSS oss-179 + FocusCloak 1.1**, installed together in one go, with automatic configuration after reboot.

> **v3.2.0 changes**: Removed the unlicensed third-party **Simple Flag Secure** (SFS). Instead, the self-written **FocusCloak `hookFlagSecure`** clears the `FLAG_SECURE` bit on the windows of the target apps (学习通 / mockexam). Screenshots and screen recording work normally, and it only applies to apps within FocusCloak's scope (it no longer disables the restriction device-wide). The SFS binary is no longer bundled; the package now contains only Vector (GPL-3.0), HMA-OSS (AGPL-3.0), and self-written code.
> Open source: this project is released under **GPL-3.0** (see [LICENSE](https://github.com/wangziyuan609-hub/cx_rootkit/blob/HEAD/LICENSE)); third-party notices are in [THIRD_PARTY_NOTICES.md](https://github.com/wangziyuan609-hub/cx_rootkit/blob/HEAD/THIRD_PARTY_NOTICES.md).
