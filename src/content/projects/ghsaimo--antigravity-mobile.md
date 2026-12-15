---
repo: "GHSaiMo/antigravity-mobile"
name: "antigravity-mobile"
description: "Multigravity — Open-source (MIT) native iOS & Android mobile companion for Google Antigravity AI Agent. Dynamic Island, APNs approvals, 5h/7d quota widgets & local Go gateway (mgy)."
readmeQualityOk: true
url: "https://github.com/GHSaiMo/antigravity-mobile"
homepage: "https://multigravity.app"
language: "Go"
languages: ["Go", "Kotlin", "Swift"]
languagePcts: [37, 25, 23]
topics: ["ai-agent", "ai-coding-agent", "android", "antigravity", "antigravity-mobile", "dynamic-island", "e2ee", "gemini", "golang", "google-antigravity"]
stars: 233
forks: 32
openIssues: 6
closedIssues: 52
watchers: 0
contributors: 15
recentReleases: 10
createdAt: "2026-09-09T14:16:22Z"
lastCommitAt: "2026-12-15T15:04:13Z"
lastReleaseAt: "2026-10-23T11:44:45Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 98
undervaluedScore: 34
maintainers: ["GHSaiMo", "HelloWorldGitHub114", "gaoLfun"]
openGraphImageUrl: "https://opengraph.githubassets.com/9c2179026b2b765f179181511bbd6a7ee021fcc695f132ff9c6e24202e43d6a4/GHSaiMo/antigravity-mobile"
fundingLinks: ["KO_FI:https://ko-fi.com/multigravity", "CUSTOM:https://afdian.com/a/multigravity"]
discussionCount: 0
---

# Multigravity 📱✨

> **Warning**
>
> ⚠️ **Attention · Antigravity `2.41.1` 适配提示**  
> 上游 Antigravity 更新至 **`2.41.1`** 后，使用 `v1.3.5` 正式版网关可能会遇到以下两个兼容性问题：
> 1. **桌面网页端 UI 文字大面积空白**（[#171](https://github.com/GHSaiMo/antigravity-mobile/issues/171)）：上游前端 `/i18n/*.json` 路由与旧版网关冲突；
> 2. **Antigravity CLI 使用 Orchestrator 模型反复报 `Model unavailable` / `API error`**（[#172](https://github.com/GHSaiMo/antigravity-mobile/issues/172)）：上游 CLI 调整了服务端托管 Orchestrator 接口策略，切入执行阶段时触发报错循环。
>
> 👉 **临时解决方案**：如已遇到上述问题，可在电脑端执行 `mgy update --beta`（若此前已装过早期 `v1.3.6-beta.2` 构建，请执行 `mgy update --beta -force`）将网关升级至最新 **[Beta 通道 (`v1.3.6-beta.2`)](https://github.com/GHSaiMo/antigravity-mobile/releases/tag/beta)** 并重启 `mgy` 即可解决（无需更新手机 App）。**如果不着急或暂未遇到上述问题，可安心等待测试完成后发布的 `v1.3.6` 正式版**（已切 Beta 的用户届时执行 `mgy update` 即可无缝切回正式版）。
