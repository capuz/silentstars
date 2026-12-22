---
repo: "maskulabs/inertia-app"
name: "inertia-app"
description: "Yii3 web application template with inertiajs"
readmeQualityOk: true
url: "https://github.com/maskulabs/inertia-app"
homepage: "https://github.com/maskulabs/inertia-app"
language: "PHP"
languages: ["PHP", "Vue"]
languagePcts: [52, 32]
topics: ["inertia", "inertiajs", "inertiajs-vue", "php", "yii", "yii3"]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 37
recentReleases: 0
createdAt: "2026-03-10T08:19:26Z"
lastCommitAt: "2026-12-22T20:24:15Z"
status: "thriving"
tags: []
healthScore: 82
undervaluedScore: 52
maintainers: ["dependabot[bot]", "marcinskubala", "vjik"]
openGraphImageUrl: "https://opengraph.githubassets.com/37aba3fb735f0f679d974f0fec07efaf16c645ca3f06421bfcbdc66e02d273be/maskulabs/inertia-app"
---

# Inertia App

Web application based on Yii 3 and Inertia.js.

## About

This repository contains an application built on top of the
[`yiisoft/app`](https://github.com/yiisoft/app) template.

It includes project-specific modifications and configuration for a web application using:

- PHP 8.5
- Yii 3
- Inertia.js
- Vue 3
- Vite

## Requirements

- PHP 8.5
- [Composer](https://getcomposer.org/)
- [Node.js](https://nodejs.org/) with npm

## Installation

### Local installation

Create a project and install dependencies:
```shell
composer create-project maskulabs/inertia-app myproject --stability=dev
cd myproject
npm install
```
> **Note**
>
> Ensure that Composer is executed with the same PHP version that will be used to run the application.

Copy the example environment file and adjust as needed:

```shell
cp .env.example .env
```

To run the app:
```shell
composer serve
```

This starts both Vite and the PHP development server. Open the application at the URL
printed in the console, usually `http://localhost:8080`.

> **Tip**
>
> Keep the local `.env` file out of version control. In production, configure
> environment variables through your server or container.
