---
repo: "ali-master/nest-shield"
name: "nest-shield"
description: "Enterprise-grade overload protection and traffic management for NestJS applications with distributed rate limiting, circuit breakers, and comprehensive monitoring"
readmeQualityOk: true
url: "https://github.com/ali-master/nest-shield"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [89]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2025-06-01T13:23:16Z"
lastCommitAt: "2026-12-26T20:43:54Z"
lastReleaseAt: "2026-12-26T15:00:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 79
maintainers: ["ali-master"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/994215696/1fa4fa41-2bdd-449d-b32c-43cb7f9ba82b"
discussionCount: 1
---

Built for scale, designed for developers</em>

---

## 🚀 Quick Start

### Installation

Supports **NestJS 10, 11 and 12 on Node.js 22.18+, 24.11+ and 26**. Bun is an optional runtime; installation, build, tests and the container work without it. This branch contains breaking changes; read the [migration notes](https://github.com/ali-master/nest-shield/blob/HEAD/docs/compatibility.md) and [production guide](https://github.com/ali-master/nest-shield/blob/HEAD/docs/deployment/production.md).

```bash
npm install @usex/nest-shield
```

Install the Nest companion peers for your framework major as shown in the [compatibility table](https://github.com/ali-master/nest-shield/blob/HEAD/docs/compatibility.md#nest-companion-packages). Keep your application's chosen `@nestjs/platform-express` or `@nestjs/platform-fastify` dependency. NestShield detects it automatically; neither platform is installed by the library. The same protection configuration works on both. See [Express and Fastify setup](https://github.com/ali-master/nest-shield/blob/HEAD/docs/http-adapters.md) for complete Node.js and Bun examples and reverse-proxy configuration.
