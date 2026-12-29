---
repo: "fanlepian1/ChaoXing-Tool"
name: "ChaoXing-Tool"
description: "Xuexitong (Chaoxing) auto-study and quiz-answering script that uses AI large language models to answer questions automatically"
originalDescription: "学习通-自动刷课做题脚本，使用AI大模型自动答题"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/fanlepian1/ChaoXing-Tool"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 11
forks: 24
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-23T13:43:27Z"
lastCommitAt: "2026-12-29T00:17:41Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 74
undervaluedScore: 57
maintainers: ["fanlepian1", "github-actions[bot]", "lispringing"]
openGraphImageUrl: "https://opengraph.githubassets.com/a37ec172adbdffd1b02d346020afee086d48bf0873e0f90c3de45089e391de9c/fanlepian1/ChaoXing-Tool"
---

# ChaoXing-Tool

A course-automation script for Xuexitong (Chaoxing). It can run locally or on GitHub Actions. It supports account and password, cookie, and QR-code login. Chapter quiz detection can use a local question bank, or connect to third-party question banks or large language models as needed.

## Running on GitHub Actions

1. Fork this repository. In your repository, open **Settings → Secrets and variables → Actions → New repository secret**, and add `CHAOXING_USERNAME` (your Xuexitong phone number) and `CHAOXING_PASSWORD` (your Xuexitong password). You can also use [QR-code and cookie login](#扫码和-cookie-登录) described below.
2. Open **Actions → 刷课 → Run workflow** and select `main`. On the first run, you can set `dry_run` to `true` to confirm that login works and the course list is visible. For a real run, if you only want to query chapter quiz answers, set `submit` to `false`.
3. Open the **Summary** of this run to see the question bank size and the hit and coverage records from the log. The full log can be downloaded from **Artifacts**.
