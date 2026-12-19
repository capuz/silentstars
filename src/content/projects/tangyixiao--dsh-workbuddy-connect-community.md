---
repo: "tangyixiao/dsh-workbuddy-connect-community"
name: "dsh-workbuddy-connect-community"
description: "Community-maintained WorkBuddy / WorkBuddy AI model provider for DeepSeek Harness, derived from corrinehu/dsh-workbuddy-connect (MIT)."
readmeQualityOk: true
url: "https://github.com/tangyixiao/dsh-workbuddy-connect-community"
homepage: "https://tangyixiao.github.io/dsh-workbuddy-connect-community/"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [73, 27]
topics: ["deepseek-harness", "dsh-plugin", "workbuddy", "community-maintained", "developer-tools"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 17
recentReleases: 10
createdAt: "2026-10-21T14:30:29Z"
lastCommitAt: "2026-12-19T09:29:22Z"
lastReleaseAt: "2026-11-04T12:44:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 64
maintainers: ["tangyixiao", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/42b992461dc6d4fe4f56fbd45e8fb6ea774ed66c7293b52f9beafef34883bca1/tangyixiao/dsh-workbuddy-connect-community"
discussionCount: 0
---

上游历史版本的功能位置截图；模型、价格与套餐以当前客户端为准。

## 开始使用

Desktop：从发行页下载 `.tgz`，在“扩展 → 插件管理 → 添加插件”中安装。命令行示例用于你明确控制的 Web profile：

```sh
dsh plugin --profile web add dsh-workbuddy-connect-community@0.1.31
```

先登录对应桌面客户端。安装社区包后，先停用原 `dsh-workbuddy-connect` 再启用社区包；两者使用相同 provider ID。CLI 诊断用 `dsh-workbuddy-connect-community doctor --share`。

## 当前状态与兼容性

| 项目 | 当前依据 |
| --- | --- |
| 源码版本 | `0.1.31` · 以 [package.json](https://github.com/tangyixiao/dsh-workbuddy-connect-community/blob/HEAD/package.json) 为准 |
| 分发方式 | `npm` · [Releases](https://github.com/tangyixiao/dsh-workbuddy-connect-community/releases) |
| DSH 源码兼容声明 | `0.2.1` 和 `0.2.2` 各自的 `rc.1` 至 `rc.5`，以及 `0.3.0-rc.2`、`0.3.0-rc.3`、`0.3.0-rc.4`，共十三个精确版本 |
| 宿主 Node.js | `^22.19.0 \|\| >=24.0.0` |
| 开发状态 | [Open issues](https://github.com/tangyixiao/dsh-workbuddy-connect-community/issues?q=is%3Aissue+is%3Aopen) · [CI](https://github.com/tangyixiao/dsh-workbuddy-connect-community/actions) |
