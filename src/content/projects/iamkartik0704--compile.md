---
repo: "iamkartik0704/compile"
name: "compile"
description: "comπle is an AI-native code editor built for developers who want a fast, lightweight IDE with intelligent assistance built in. v2.0.0 is now written in Go with Wails v3, with the React frontend kept on top, replacing the earlier Electron + Node.js stack."
readmeQualityOk: true
url: "https://github.com/iamkartik0704/compile"
homepage: "https://www.compilecode.in/"
language: "JavaScript"
languages: ["JavaScript", "HTML"]
languagePcts: [49, 24]
stars: 22
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-25T10:35:40Z"
lastCommitAt: "2026-12-27T15:27:32Z"
lastReleaseAt: "2026-07-08T13:51:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 41
maintainers: ["iamkartik0704", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/247258fae0bc934083a2d8611ac3fa2a9ab7eb83742360f2aa4c63fa72b9ded2/iamkartik0704/compile"
---

# comπle Editor

comπle is a Wails v3 desktop IDE with a Go backend and a React/Monaco editor. This branch builds native Windows and macOS apps, plus Linux desktop packages and a containerized desktop.

To pilot account-based hosted AI usage, see [AI token credits](https://github.com/iamkartik0704/compile/blob/HEAD/docs/ai-credits.md).

## Build from source

Install Git, the Go version in [go.mod](https://github.com/iamkartik0704/compile/blob/HEAD/go.mod), and the Node.js version in the [build workflow](https://github.com/iamkartik0704/compile/blob/HEAD/.github/workflows/build.yml). Build the frontend before calling Go because the executable embeds `dist-wails`.

```sh
npm ci --ignore-scripts
npm run build
go test . ./internal/... ./cmd/...
go vet . ./internal/... ./cmd/...
go run .
```

For accounts and settings sync, copy `.env.example` to `.env` and set your Supabase project URL and publishable client key. Vite embeds these public values in the app. Keep service-role, secret, and signing keys outside `VITE_*`. Add `comiple://auth-callback` to the Supabase project's allowed redirect URLs. OAuth uses the system browser and PKCE.
