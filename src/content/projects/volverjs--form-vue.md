---
repo: "volverjs/form-vue"
name: "form-vue"
description: "Vue 3 forms made simple with @volverjs/ui-vue and Zod."
readmeQualityOk: true
url: "https://github.com/volverjs/form-vue"
homepage: "https://github.com/volverjs/form-vue"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
topics: ["form", "validation", "vue3", "zod"]
stars: 14
forks: 0
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2023-02-28T10:28:59Z"
lastCommitAt: "2026-12-16T16:44:22Z"
lastReleaseAt: "2023-03-21T14:29:22Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 71
maintainers: ["alessandrobellesia", "francescobruno99", "depfu[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b0333fa3e3080e80089d4fb93537aff4128461bc7adfa7629df9dc451f0e43c5/volverjs/form-vue"
---

## @volverjs/form-vue

`form` `form-field` `form-wrapper` `vue3` `zod` `validation`

maintained with ❤️ by

## Install

The npm package supports Node.js `^20.19.0 || >=22.12.0`. On Node.js 20, use VueUse 14 because VueUse 15 requires Node.js 22.
For development, use Node.js 26 LTS (`nvm use`) and pnpm 12.

```bash
# pnpm
pnpm add @volverjs/form-vue

# yarn
yarn add @volverjs/form-vue

# npm
npm install @volverjs/form-vue --save
```

## Usage

`@volverjs/form-vue` allow you to create a Vue 3 form with [`@volverjs/ui-vue`](https://github.com/volverjs/ui-vue) components from a [Zod Object](https://zod.dev/?id=objects) schema. It provides two functions: `createForm()` and `useForm()`.

## Plugin

`createForm()` defines globally three components `VvForm`, `VvFormWrapper`, and `VvFormField` through a [Vue 3 Plugin](https://vuejs.org/guide/reusability/plugins.html).
