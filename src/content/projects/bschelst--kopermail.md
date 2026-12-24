---
repo: "bschelst/kopermail"
name: "kopermail"
description: "Mailclient written in Rust, compatible with O365, with Kopermail gateway & TUI version"
readmeQualityOk: true
url: "https://github.com/bschelst/kopermail"
homepage: "https://kopermail.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["mail", "office-365", "outlook", "outlook-365", "outlook-calendar", "outlook-smtp", "outlook-web", "gmail", "imap", "open-source"]
stars: 18
forks: 1
openIssues: 3
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 9
createdAt: "2026-11-29T19:26:18Z"
lastCommitAt: "2026-12-24T12:05:25Z"
lastReleaseAt: "2026-12-23T01:25:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 47
maintainers: ["bschelst"]
openGraphImageUrl: "https://opengraph.githubassets.com/8904b5b189d5c140722fc0de1488ae75c5bf936349279100221ab1ba90f1925f/bschelst/kopermail"
discussionCount: 2
---

A fast, native mail client for Microsoft 365, Outlook.com, Gmail, imap and pop3, written in Rust.

Kopermail is a desktop mail client that looks and works like Outlook on the web, without
living in a browser tab. It opens in less than 500 ms with your mail already on screen,
because that mail sits in an encrypted local cache. It also stays readable offline.

It signs in to Microsoft the same way you do: through a Chromium-based browser that Kopermail
starts and drives itself. So there is no app registration in your tenant, no admin consent, and
Kopermail never sees your password. If you are looking for Teams in Rust, there is the
[rusty-teams](https://github.com/danieldaeschle/rusty-teams) project.

_"Why did you create this?" "Is it another Rust project"?_

No, it's not. Linux has been my primary desktop for more than 27 years (yes, I'm that old). My employer provides an O365 environment, which worked quite well on Linux through the browser, despite being slow. Lately, however, they started blocking Linux, "just because". I was stuck using multiple laptops to do my work, which was a real burden.
