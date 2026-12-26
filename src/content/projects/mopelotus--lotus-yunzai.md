---
repo: "MOPELotus/Lotus-Yunzai"
name: "Lotus-Yunzai"
description: "Lotus-Yunzai · Yunzai Bot Host"
originalDescription: "Lotus-Yunzai · 云崽机器人宿主"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/MOPELotus/Lotus-Yunzai"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [82]
stars: 7
forks: 1
openIssues: 0
closedIssues: 19
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-18T14:54:04Z"
lastCommitAt: "2026-12-26T12:01:20Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 55
maintainers: ["MOPELotus", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/52783c5594c99af4816f8b225f2eaf0da635d2f1f2b936439efc0f4ef921770f/MOPELotus/Lotus-Yunzai"
---

# Lotus-Yunzai

For the deployment entry point and environment requirements, see [安装与部署](https://github.com/MOPELotus/Lotus-Yunzai/blob/HEAD/docs/operator/deployment.md) (Installation and Deployment).

## Dependencies

- Bun: version `1.4.4` is required
- Git: used to pull the source code and submodules
- tar: `tar` is required when Valkey is downloaded by default managed download on Linux. For setup notes on other platforms, see [安装与部署](https://github.com/MOPELotus/Lotus-Yunzai/blob/HEAD/docs/operator/deployment.md) (Installation and Deployment)
- Fresh installs do not require Redis, PM2, or Node.js to be installed beforehand. If Redis / Valkey configuration already exists in the environment, it will be preserved and used first

## Quick Start

```bash
git clone https://github.com/MOPELotus/Lotus-Yunzai.git
cd Lotus-Yunzai
bun run init
bun run start
```

`bun run init` handles submodule initialization and dependency installation. For running in the background, viewing logs, and managing status, see [运行与日常维护](https://github.com/MOPELotus/Lotus-Yunzai/blob/HEAD/docs/operator/operations.md) (Operation and Routine Maintenance).
