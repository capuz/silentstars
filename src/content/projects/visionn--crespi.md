---
repo: "visionn/crespi"
name: "crespi"
description: "Visit an UNESCO world heritage from your sofa"
readmeQualityOk: true
url: "https://github.com/visionn/crespi"
homepage: "https://visionn.github.io/crespi"
language: "JavaScript"
languages: ["JavaScript", "CSS"]
languagePcts: [73, 26]
topics: ["threejs", "webgl", "javascript", "vr", "virtual-tour", "virtual-reality", "italy", "react", "redux", "react-redux"]
stars: 9
forks: 3
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2018-10-02T06:07:39Z"
lastCommitAt: "2026-12-21T19:48:01Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 50
maintainers: ["defending1"]
openGraphImageUrl: "https://opengraph.githubassets.com/57de9d174420cae373e1c6877ab0c7ad4db77374f28461ef98b65b77569897fd/visionn/crespi"
---

# crespi

With the rapid growth of new technologies, the real world is increasingly moving online: from the local cafe to the barber shop, almost everything has a webpage.

We set out to imagine what the internet of the future could feel like, starting from the look of an ordinary website and turning it into something closer to reality. Here is how we built it.

## Installation and Usage

```bash
git clone https://github.com/visionn/crespi
cd crespi
bun install
bun run dev
```

Available scripts:

- `bun run dev` - Start the local development server
- `bun run build` - Build the production bundle into `dist/`
- `bun run preview` - Preview the production build locally
- `bun run lint` - Check source files with ESLint

## Deployment

The site is deployed to GitHub Pages via GitHub Actions (see `.github/workflows/deploy.yml`) at <https://visionn.github.io/crespi/>.

Because GitHub Actions runners do not have Bun installed, the CI pipeline uses Node.js and npm instead:

- `npm ci` installs dependencies from the committed `package-lock.json`
- `npm run build` produces the static bundle in `dist/`, which is uploaded and deployed to Pages
