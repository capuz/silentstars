---
repo: "amirkabiri/chvm"
name: "chvm"
description: "Chromium Version Manager"
readmeQualityOk: true
url: "https://github.com/amirkabiri/chvm"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [58, 31]
stars: 40
forks: 5
openIssues: 16
closedIssues: 46
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-09-29T21:40:21Z"
lastCommitAt: "2026-12-14T09:50:24Z"
lastReleaseAt: "2025-11-06T14:53:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 54
maintainers: ["amirkabiri", "semantic-release-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/28664b9f3915696c04f449697e1c0802e1dc1381508851c151e5a3573709cd13/amirkabiri/chvm"
---

# chvm: Chromium Version Manager

Install exact browser builds side by side. Reproduce frontend bugs without replacing your everyday browser.

[Documentation and getting started](https://amirkabiri.github.io/chvm/)

## Try it

**Apple Silicon macOS or Windows x64 · Node.js 20+**

On a Mac, `node -p process.arch` should print `arm64`.

```sh
npx --yes chvm@1.16.1 update
npx --yes chvm@1.16.1 install 1465706
npx --yes chvm@1.16.1 which 1465706
```

**Ubuntu 22.04 x64?** [Compare Chrome 156 and 158 in Playwright or Cypress](https://amirkabiri.github.io/chvm/#ci-quick-start).

[Supported builds](https://github.com/amirkabiri/chvm/blob/main/docs/verified-browser-coverage.md) · [Commands, browsers, and proxies](https://github.com/amirkabiri/chvm/blob/main/docs/cli-guide.md) · [Report a compatibility issue](https://github.com/amirkabiri/chvm/issues/new?template=browser-compatibility.yml)

## License

[MIT](https://github.com/amirkabiri/chvm/blob/HEAD/LICENSE)
