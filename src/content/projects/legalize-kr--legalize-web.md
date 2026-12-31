---
repo: "legalize-kr/legalize-web"
name: "legalize-web"
description: "legalize.kr homepage repository"
originalDescription: "legalize.kr 홈페이지 저장소"
descriptionLang: "ko"
readmeQualityOk: true
url: "https://github.com/legalize-kr/legalize-web"
homepage: "https://legalize.kr/"
language: "HTML"
languages: ["HTML"]
languagePcts: [74]
topics: ["eleventy-website", "korean-law", "web", "eleventy", "korean-precedent", "legal-documents", "legalize-kr", "static-site"]
stars: 8
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-04-01T12:31:01Z"
lastCommitAt: "2026-12-31T11:28:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 66
maintainers: ["9bow"]
openGraphImageUrl: "https://opengraph.githubassets.com/1872cb28cf55452f244c75f803cfd9a72f604ef942f589198871e819ffe8ac9d/legalize-kr/legalize-web"
discussionCount: 1
---

# legalize-web

Source for the [legalize.kr](https://legalize.kr) website. It is a static site built with [Eleventy](https://www.11ty.dev/) and deployed to GitHub Pages.

> This repository is used together with [`legalize-kr/legalize-kr`](https://github.com/legalize-kr/legalize-kr) (statutes), [`legalize-kr/precedent-kr`](https://github.com/legalize-kr/precedent-kr) (court precedents), and [`legalize-kr/legalize-pipeline`](https://github.com/legalize-kr/legalize-pipeline) (pipeline).

## Quick start

```bash
npm install
npm run dev       # local server (http://localhost:8080)
npm run build     # static build → _site/
```

`npm install` only installs dependencies. Run the following commands separately only if you want to view the local original images as well.

```bash
npm run images:link     # ../.cache/images → local-images symbolic link
npm run images:prepare  # regenerate the image index + local-images link
```
