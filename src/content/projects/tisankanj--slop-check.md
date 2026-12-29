---
repo: "tisankanj/slop-check"
name: "slop-check"
description: "Linter for leftovers of AI-generated code in your git diff: swallowed errors, placeholder code, debug logs. CLI, GitHub Action and pre-commit hook."
readmeQualityOk: true
url: "https://github.com/tisankanj/slop-check"
homepage: "https://www.npmjs.com/package/@tisankan/slop-check"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["ai", "ai-slop", "claude-code", "cli", "code-review", "copilot", "cursor", "github-action", "linter", "ai-generated-code"]
stars: 8
forks: 86
openIssues: 71
closedIssues: 243
watchers: 0
contributors: 79
recentReleases: 10
createdAt: "2026-11-19T15:07:42Z"
lastCommitAt: "2026-12-29T10:30:58Z"
lastReleaseAt: "2026-12-27T13:29:20Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "funded", "release_machine", "fork_magnet"]
healthScore: 95
undervaluedScore: 76
maintainers: ["tisankanj", "omerdeb", "ayamzbalie"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1464300916/42624424-06fd-40ef-b67e-3d4495af0127"
fundingLinks: ["GITHUB:https://github.com/tisankanj", "BUY_ME_A_COFFEE:https://buymeacoffee.com/tisankanj"]
discussionCount: 3
---

# slop-check

**Catch AI slop in your diff before your reviewer does.**

slop-check is a free, zero-dependency linter for the leftovers of AI-generated
code. AI writes code fast, and it leaves things behind: swallowed errors,
`// ... existing code ...` pasted from a chat, comments that narrate the edit,
`as any`, debug logs. slop-check reads only the lines your git diff adds, flags
those leftovers with a one-line reason, and gives the change one number: the
slop score.

Run it as a command line tool, a GitHub Action or a pre-commit hook. It works the
same whether the code came from Claude Code, Cursor, GitHub Copilot, ChatGPT or a
person.

```ts
import { db } from './db';

// Get user by id
export async function getUserById(id: string) {
  try {
    const user = await db.users.find(id);
    console.log('user:', user);
    return user;
  } catch (error) {}
}

// Updated to use the new cache API
export function saveUser(user: any) {
  // ... existing code ...
  console.log('✅ User saved');
}

// In a real application you would rotate this key
const apiKey = 'your-api-key-here';
```

Commit message: `feat: supercharge user caching`.
