---
repo: "bharath-arch/chatly-sdk"
name: "chatly-sdk"
description: "Work In progress end-to-end encrypted chat SDK with WhatsApp-style features."
readmeQualityOk: true
url: "https://github.com/bharath-arch/chatly-sdk"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
stars: 7
forks: 0
openIssues: 28
closedIssues: 22
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2025-11-18T19:32:08Z"
lastCommitAt: "2026-12-28T11:42:52Z"
lastReleaseAt: "2026-12-26T12:13:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 84
undervaluedScore: 76
maintainers: ["bharath-arch"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f172802d5bb31fe3fb16fcaae171702aafc9672bac89406e6264cd18ccc5899/bharath-arch/chatly-sdk"
---

# 🔐 Chatly SDK

End-to-end encrypted chat SDK with WhatsApp-style features, event-driven architecture, and automatic reconnection.

> **Important**
>
> **Messages and files are end-to-end encrypted, but no independent third party has audited this yet** ([#22](https://github.com/bharath-arch/chatly-sdk/issues/22)).
> - They are encrypted on the sender's device, and only the recipients' devices have the keys. The server relays what it cannot read.
> - The encryption is Olm and Megolm, from the open source library [vodozemac](https://github.com/matrix-org/vodozemac). How Chatly uses it is our own work, and that is what needs the audit.
> - An AI-assisted static source review of `3.0.1` (`323e926`) was completed with Gemini — see [docs/security-review-3.0.1.md](https://github.com/bharath-arch/chatly-sdk/blob/HEAD/docs/security-review-3.0.1.md). This does not replace an independent third-party audit.
> - The server still sees who writes to whom and when. It also hands out keys and group members, so [verify contacts and confirm new members](#verify-contacts-and-group-members-v30).
> - Until it is audited, do not rely on it where a leak could seriously harm someone.
