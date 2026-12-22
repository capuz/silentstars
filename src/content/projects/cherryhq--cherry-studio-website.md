---
repo: "CherryHQ/cherry-studio-website"
name: "cherry-studio-website"
description: "Cherry Studio Official Website"
readmeQualityOk: true
url: "https://github.com/CherryHQ/cherry-studio-website"
homepage: "https://cherryai.com"
language: "TypeScript"
languages: ["TypeScript", "HTML"]
languagePcts: [57, 27]
stars: 10
forks: 15
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 22
recentReleases: 0
createdAt: "2025-02-05T06:34:27Z"
lastCommitAt: "2026-12-22T12:45:14Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 88
undervaluedScore: 83
maintainers: ["github-actions[bot]", "kangfenmao", "cherry-docs-sync[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5ee1ad3ac17798e659e51d84dea3a691ba5ebfb728412fb4f414baa19ffc0e58/CherryHQ/cherry-studio-website"
---

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default tseslint.config({
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```
