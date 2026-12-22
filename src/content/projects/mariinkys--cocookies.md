---
repo: "mariinkys/cocookies"
name: "cocookies"
description: "A self-hostable recipe manager"
readmeQualityOk: true
url: "https://github.com/mariinkys/cocookies"
language: "Rust"
languages: ["Rust", "Vue"]
languagePcts: [63, 24]
topics: ["cooking", "recipe-manager", "recipes", "self-hosted", "selfhosted", "java", "java-springboot", "vue"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2024-12-23T20:21:16Z"
lastCommitAt: "2026-12-22T20:12:37Z"
lastReleaseAt: "2026-07-11T16:19:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 54
maintainers: ["mariinkys"]
openGraphImageUrl: "https://opengraph.githubassets.com/0990c412bf699453f49e27a93839bb5176123df731b4ff6c149d23378ef79be6/mariinkys/cocookies"
---

## Features

- Multiple users, who can share recipes with each other
- Guest access: read shared recipes without an account
- Ingredient quantities that adapt to the number of servings
- Photos, compressed when they are uploaded
- Nutrition facts
- PDF download
- AI import from photos, PDFs and websites, with your own [Ollama](https://ollama.com)
- Spanish and English, light and dark themes

## Self-hosting

```sh
docker compose up -d
```

On ZimaOS or CasaOS, import [Cocookies.yaml](https://github.com/mariinkys/cocookies/blob/HEAD/Cocookies.yaml) as a custom app.

The app is served on port 8080. Create your account and, if nobody else needs one, set
`ALLOW_REGISTRATION=false`.
