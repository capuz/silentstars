---
repo: "flare-collection/flare-redact"
name: "flare-redact"
description: "Keep secrets and PII out of logs, Sentry, LLM prompts and commits. Reads values, not field names. Zero dependencies."
readmeQualityOk: true
url: "https://github.com/flare-collection/flare-redact"
homepage: "https://flare-collection.github.io/flare-redact/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [28]
topics: ["data-masking", "gdpr", "nodejs", "pii", "privacy", "redaction", "security", "typescript", "zero-dependency", "ai-privacy"]
stars: 56
forks: 2
openIssues: 0
closedIssues: 2
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2026-07-14T08:40:17Z"
lastCommitAt: "2026-12-05T19:36:04Z"
lastReleaseAt: "2026-08-09T14:55:12Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 92
undervaluedScore: 35
maintainers: ["umudhasanli", "tuncayaliyev", "doofzoff"]
openGraphImageUrl: "https://opengraph.githubassets.com/28b2580351acddb80b6212839a91ec52ae4649338d0b73a89862f7f8a9bfcad4/flare-collection/flare-redact"
discussionCount: 0
---

It reads the values, not the field names. Zero dependencies.

  · <a href="https://github.com/flare-collection/flare-redact/blob/main/docs/guide.md">Guide</a>
  · <a href="https://github.com/flare-collection/flare-redact/blob/main/docs/guide.md#api">API</a>
  · <a href="https://flare-collection.github.io/flare-redact/guides/">Recipes</a>
  · <a href="https://flare-collection.github.io/flare-redact/llms-full.txt">Docs for AI assistants</a>

Someone logs an object, a session token was inside it, and now that token sits
in your log aggregator, your error tracker and an LLM provider's servers.
Redaction by field name only hides the fields you remembered to list.
**flare-redact** looks at the values themselves, so the AWS key pasted into a
`note` field and the card number inside a stack trace are masked too.

```js
import { redact } from 'flare-redact';

redact('User alice@corp.com paid with 4242 4242 4242 4242, token ghp_' + 'a'.repeat(36));
// → 'User a***@*** paid with **** **** **** 4242, token ghp_***'

redact({ user: 'bob@corp.com', password: 'hunter2', note: 'my key is AKIAIOSFODNN7EXAMPLE' });
// → { user: 'b***@***', password: '***', note: 'my key is AKIA***' }
```
