---
repo: "kaishi00/hermes-conduit-notifier"
name: "hermes-conduit-notifier"
description: "Hermes plugin for Hermes Conduit push notifications"
readmeQualityOk: true
url: "https://github.com/kaishi00/hermes-conduit-notifier"
homepage: "https://hermesconduit.app/"
language: "Python"
languages: ["Python"]
languagePcts: [94]
stars: 126
forks: 52
openIssues: 13
closedIssues: 250
watchers: 1
contributors: 12
recentReleases: 0
createdAt: "2026-07-18T16:20:32Z"
lastCommitAt: "2026-12-05T12:26:25Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 99
undervaluedScore: 36
maintainers: ["kaishi00", "XRGC-Digital", "scottatron"]
openGraphImageUrl: "https://opengraph.githubassets.com/69568180f108e86554504bd9aef349b93af85d26791e3061384148065eb567b2/kaishi00/hermes-conduit-notifier"
fundingLinks: ["GITHUB:https://github.com/kaishi00", "KO_FI:https://ko-fi.com/agrias"]
---

# Hermes Conduit Notifier

Hermes Conduit Notifier is the open-source Hermes plugin that connects a Hermes host to the [Hermes Conduit](https://github.com/kaishi00/hermes-conduit) iPhone, iPad and Apple Watch app. [Conduit for desktop](https://github.com/kaishi00/hermes-conduit-desktop) on Mac, Windows and Linux uses it too. It started as the notification sender and now carries most of what Conduit needs from the host:

- **Notifications and calls**: approval, input, reply, failure and background-task notifications, Hermes calling you (CallKit on the phone and Watch), and Lock Screen progress while a turn runs, all delivered through the Conduit push relay in [`relay/`](https://github.com/kaishi00/hermes-conduit-notifier/blob/HEAD/relay/), end-to-end encrypted where APNs allows.
- **Live voice**: single-use Gemini Live tokens, temporary Qwen Live credentials, GPT-Live sessions on the host's ChatGPT subscription or API key, Grok Live relayed with the host's xAI sign-in, Local Live and Classic voice through your own speech server, voice web lookups, memory and personality for voice, and saved call transcripts.
