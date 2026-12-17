---
repo: "Tinywan/webman-typephp"
name: "webman-typephp"
description: "typephp build library for webman plugin"
readmeQualityOk: true
url: "https://github.com/Tinywan/webman-typephp"
homepage: "https://www.workerman.net/plugin/224"
language: "PHP"
languages: ["PHP"]
languagePcts: [92]
topics: ["aot", "php", "tinywan", "typephp", "webman", "workerman"]
stars: 13
forks: 2
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-09-05T14:51:34Z"
lastCommitAt: "2026-12-17T05:28:55Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 63
undervaluedScore: 15
maintainers: ["Tinywan"]
openGraphImageUrl: "https://opengraph.githubassets.com/11387ad65e7caa04f8c03324967f3597115145069797eecbac97254bc158d4c3/Tinywan/webman-typephp"
---

# Webman TypePHP AOT Build Plugin

**Compile Webman applications into portable, production-ready Linux native artifacts**

[English](https://github.com/Tinywan/webman-typephp/blob/HEAD/README.md) | [中文](https://github.com/Tinywan/webman-typephp/blob/HEAD/README.zh-CN.md)

## 📖 Introduction

`tinywan/webman-typephp` is a [TypePHP AOT](https://swoole.com/aot/zh) build plugin designed for Webman 2.x. It automatically inspects existing Webman projects, generates AOT compilation entrypoints and configurations, builds the application using pinned Docker builder images, and packages a deployment-ready `dist/` directory for target Linux servers.

The host system only requires PHP, Composer, and Docker. No C++, Clang, or TypePHP compilation toolchains need to be installed locally.

## 🚀 Quick Start

### 1. Install Plugin

Run the following command in your Webman project root:

```bash
composer require tinywan/webman-typephp --dev
```

### 2. Environment Check

Check and verify PHP version, Docker CLI, and Docker daemon availability:

```bash
php webman typephp:doctor
```
