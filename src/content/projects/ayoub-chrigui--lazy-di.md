---
repo: "ayoub-chrigui/lazy-di"
name: "lazy-di"
description: "Zero-ceremony dependency injection for TypeScript"
readmeQualityOk: true
url: "https://github.com/ayoub-chrigui/lazy-di"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["decorators", "dependency-injection", "dependency-injection-container", "inversion-of-control", "inversion-of-control-container", "ioc", "ioc-container", "reflect-metadata", "typescript"]
stars: 24
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-04-29T07:45:06Z"
lastCommitAt: "2026-12-17T10:19:24Z"
lastReleaseAt: "2026-12-17T10:19:59Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 70
undervaluedScore: 9
maintainers: ["ayoub-chrigui"]
openGraphImageUrl: "https://opengraph.githubassets.com/fe1eb5290d669cfbb06e811ec023eecd5e46e1986b9f38bcaca2a39d52c4bc7a/ayoub-chrigui/lazy-di"
---

**Zero-ceremony dependency injection for TypeScript.**

No manual bindings. No string tokens. Just decorate your classes and resolve.

```typescript
@Injectable()
class Database {
  query(sql: string) { ... }
}

@Injectable()
class UserRepository {
  constructor(private db: Database) {}
}

const container = Container.create();
const repo = container.get(UserRepository); // Database injected automatically
```

---

## Why lazy-di

Most TypeScript DI containers require a central binding file. In InversifyJS it looks like this:
