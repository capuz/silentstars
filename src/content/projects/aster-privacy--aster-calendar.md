---
repo: "Aster-Privacy/Aster-Calendar"
name: "Aster-Calendar"
description: "Cross-platform encrypted calendar for Aster"
readmeQualityOk: true
url: "https://github.com/Aster-Privacy/Aster-Calendar"
homepage: "https://calendar.aster.me"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["calendar", "cryptography", "encryption", "end-to-end-encryption", "privacy"]
stars: 7
forks: 2
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-11-02T18:22:41Z"
lastCommitAt: "2026-12-29T13:44:33Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 60
maintainers: ["findleyl", "dependabot[bot]", "diogovbs"]
openGraphImageUrl: "https://opengraph.githubassets.com/30ad15ad7f84f7e039af2454b482a891e3745ffd7e686eed261050e02c32148e/Aster-Privacy/Aster-Calendar"
---

Aster Calendar is a free, open-source calendar with end-to-end encryption. Your events are encrypted on your device before they sync, so we have no way to see what you have planned, who you are meeting, or where you are going.

Aster Calendar is in public beta at [calendar.astermail.org](https://calendar.astermail.org), and it uses the same account as Aster Mail. If you already have an Aster Mail account, you can sign in right away. A phone number is not required, and a recovery email is optional, although some new accounts are asked to verify one before they continue.

## How it works

Every event is encrypted with AES-256-GCM, including its title, description, location, attendees, reminders, recurrence rule, and start and end times. The key is derived on your device from your account keys and your post-quantum identity key, and it never reaches our servers in readable form. Each event is also tied to its own ID, its calendar, and a revision number, so your device notices if an event is moved, swapped, or replaced with an older copy.
