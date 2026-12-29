---
repo: "FakeRocket543/yabomish"
name: "yabomish"
description: "Swift based Boshiamy IM"
originalDescription: "Swift based Boshiamy IM"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/FakeRocket543/yabomish"
language: "Swift"
languages: ["Swift"]
languagePcts: [77]
stars: 57
forks: 6
openIssues: 0
closedIssues: 31
watchers: 0
contributors: 4
recentReleases: 4
createdAt: "2026-03-11T03:03:23Z"
lastCommitAt: "2026-12-29T15:39:45Z"
lastReleaseAt: "2026-12-14T04:29:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 51
maintainers: ["FakeRocket543"]
openGraphImageUrl: "https://opengraph.githubassets.com/35419a8db4f3cddaa027de32e60a37356c794923f6df5be7472bf0b98fe78405/FakeRocket543/yabomish"
---

# Yabomish 🦐

A pure Swift, zero-dependency Boshiamy (嘸蝦米) input method for macOS. Typing, code lookup, and Traditional/Simplified Chinese conversion run offline on this Mac. The network is used only in the following cases: downloading the association corpus on first typing; when using AI features, the prompt and `{clip}` are sent to the endpoint you configure (Apple Intelligence and local services at 127.0.0.1 do not leave this Mac); when opening the AI tab of the settings app, if the provider catalog has not yet been loaded in this session, it is fetched from models.dev.

📖 **[User Manual](https://fakerocket543.github.io/yabomish/)**

## Requirements and Compatibility

- macOS 14.0 (Sonoma) or later (Apple Silicon and Intel; the installer package is a universal binary)
- Boshiamy CIN character table (`liu.cin`, obtained by the user)
- Building from source additionally requires Xcode Command Line Tools (not needed for DMG installation)
