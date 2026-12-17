---
repo: "kaishi00/hermes-conduit-notifier"
name: "hermes-conduit-notifier"
description: "Hermes plugin for Hermes Conduit push notifications"
readmeQualityOk: true
url: "https://github.com/kaishi00/hermes-conduit-notifier"
homepage: "https://hermesconduit.app/"
language: "Python"
languages: ["Python"]
languagePcts: [92]
stars: 144
forks: 73
openIssues: 8
closedIssues: 352
watchers: 1
contributors: 13
recentReleases: 0
createdAt: "2026-07-18T16:20:32Z"
lastCommitAt: "2026-12-17T22:54:01Z"
status: "thriving"
tags: ["funded", "fork_magnet"]
healthScore: 99
undervaluedScore: 36
maintainers: ["kaishi00", "github-actions[bot]", "malaiwah"]
openGraphImageUrl: "https://opengraph.githubassets.com/51570a78d9876a4441f61c3acc21456c8433129f7d6273d71b1ee72e99dee38b/kaishi00/hermes-conduit-notifier"
fundingLinks: ["GITHUB:https://github.com/kaishi00", "KO_FI:https://ko-fi.com/agrias"]
---

# Hermes Conduit Notifier

Hermes Conduit Notifier is the open-source Hermes plugin that connects a Hermes host to the [Hermes Conduit](https://github.com/kaishi00/hermes-conduit) iPhone, iPad and Apple Watch app. [Conduit for desktop](https://github.com/kaishi00/hermes-conduit-desktop) on Mac, Windows and Linux uses it too. It started as the notification sender and now carries most of what Conduit needs from the host:

- **Notifications and calls**: approval, input, reply, failure and background-task notifications, Hermes calling you (CallKit on the phone and Watch), and Lock Screen progress while a turn runs, all delivered through the Conduit push relay in [`relay/`](https://github.com/kaishi00/hermes-conduit-notifier/blob/HEAD/relay/), end-to-end encrypted where APNs allows.
- **Live voice**: single-use Gemini Live tokens, temporary Qwen Live credentials, GPT-Live sessions on the host's ChatGPT subscription or API key, Grok Live relayed with the host's xAI sign-in, Local Live and Classic voice through your own speech server, voice web lookups, memory and personality for voice, and saved call transcripts.
