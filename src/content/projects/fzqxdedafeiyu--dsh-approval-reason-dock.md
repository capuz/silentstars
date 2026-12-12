---
repo: "FzqxDedafeiyu/dsh-approval-reason-dock"
name: "dsh-approval-reason-dock"
description: "Adds optional notes and confirmation to DSH approval prompts; 0.3.0 adds delivered-notice feedback, a browser-local approval log and a gentle update check. Non-invasive client-only overlay; the built-in approval card and DSH security architecture stay untouched."
readmeQualityOk: true
url: "https://github.com/FzqxDedafeiyu/dsh-approval-reason-dock"
homepage: "https://www.npmjs.com/package/dsh-approval-reason-dock"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["approval", "cordis", "deepseek-harness", "dsh", "dsh-plugin", "ui"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-08T14:22:07Z"
lastCommitAt: "2026-12-12T21:22:46Z"
lastReleaseAt: "2026-12-03T08:25:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 54
maintainers: ["FzqxDedafeiyu"]
openGraphImageUrl: "https://opengraph.githubassets.com/ac705dc11d71b16cc4c7f721a4fe5694cda73038bffa47bb78f6e87535810f52/FzqxDedafeiyu/dsh-approval-reason-dock"
---

# dsh-approval-reason-dock

An additive web-client plugin for [DeepSeek Harness](https://github.com/deepseek-ai) that attaches an optional **note** to either approval decision: a rejection reason, or an allow note. The note is delivered into the running turn as a steering user message *before* the approval is answered, so the model reads it in its next step instead of guessing why the action was denied — or what constraints came with the permit. Allows are guarded by a confirmation view: the plugin only ships your note, it never widens what the approval authorizes. `0.3.0` adds three optional conveniences on the same client-only path — a brief delivered notice after an allow-with-note, an approval log kept only in this browser, and an update check that prints the command instead of installing anything; the built-in approval card is still never replaced or edited.

[中文说明](https://github.com/FzqxDedafeiyu/dsh-approval-reason-dock/blob/HEAD/README.zh.md)
