---
repo: "TogetherForStudy/jxust-yqlx-weapp"
name: "jxust-yqlx-weapp"
description: "Jiangli Together for Study: WeChat Mini Program Frontend"
originalDescription: "江理一起来学微信小程序前端"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/TogetherForStudy/jxust-yqlx-weapp"
language: "Vue"
languages: ["Vue", "JavaScript"]
languagePcts: [77, 23]
stars: 6
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-06-19T08:23:24Z"
lastCommitAt: "2026-12-27T12:44:07Z"
lastReleaseAt: "2026-07-04T15:21:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 62
undervaluedScore: 50
maintainers: ["Sealt"]
openGraphImageUrl: "https://opengraph.githubassets.com/d5aa9431fc2cd0feb2c04ac2020f6260bb763f1d6c4674b611c3808d399e3f91/TogetherForStudy/jxust-yqlx-weapp"
---

# Jiangli Together for Study · WeChat Mini Program

A WeChat mini program for students of Jiangxi University of Science and Technology, built with Taro 4.2, Vue 3, Pinia, and Tailwind CSS 4.

[Server](https://github.com/TogetherForStudy/jxust-yqlx-server) · [Admin Console](https://github.com/TogetherForStudy/jxust-yqlx-admin) · [WeChat Mini Program](https://github.com/TogetherForStudy/jxust-yqlx-weapp)

## Local Development

Node.js 24, pnpm 11.22.0, and WeChat Developer Tools are recommended. Run the following commands in the repository root.

```sh
pnpm install --frozen-lockfile
cp -n .env.example .env.local
```

In `.env.local`, set `TARO_APP_API_BASE_URL=http://localhost:8080`, using the backend site root URL. Run `pnpm dev:weapp`, then import the repository root into WeChat Developer Tools and verify the AppID. [project.config.json](https://github.com/TogetherForStudy/jxust-yqlx-weapp/blob/HEAD/project.config.json) points the mini program directory to `dist/`.
