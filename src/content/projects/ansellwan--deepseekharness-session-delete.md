---
repo: "Ansellwan/DeepSeekHarness-Session-Delete"
name: "DeepSeekHarness-Session-Delete"
description: "Adds the missing official 'Delete session' action to the DeepSeek Harness sidebar, and provides a bulk 'Clean up groups' panel at the bottom: running items are greyed out, require a second confirmation, and are deleted for real from the registry and disk. Delete-session action + workspace cleanup panel for the DeepSeek Harness sidebar."
originalDescription: "为 DeepSeek Harness 侧栏补上官方缺失的「删除会话」，并在底部提供「清理分组」批量面板：运行中置灰、二次确认、注册表与磁盘真删除。 Delete-session action + workspace cleanup panel for the DeepSeek Harness sidebar."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Ansellwan/DeepSeekHarness-Session-Delete"
homepage: "https://github.com/Ansellwan/DeepSeekHarness-Session-Delete#readme"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["deepseek-harness", "dsh-plugin", "session-management", "deepseek", "dsh", "dsh-desktop", "dsh-plugins", "session-delete", "awesome-dsh-plugin"]
stars: 11
forks: 6
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 4
createdAt: "2026-10-12T05:32:45Z"
lastCommitAt: "2026-12-25T03:56:52Z"
lastReleaseAt: "2026-11-23T04:19:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 95
undervaluedScore: 67
maintainers: ["Ansellwan", "Frog755", "GTilor"]
openGraphImageUrl: "https://opengraph.githubassets.com/77bfcd37cf86014bf2e948e8e7688090f6f357183cdeb364665ae872e33aa0e1/Ansellwan/DeepSeekHarness-Session-Delete"
discussionCount: 0
---

# DeepSeekHarness Session Delete / DSH Delete Session

[Changelog](https://github.com/Ansellwan/DeepSeekHarness-Session-Delete/releases) · [Feedback](https://github.com/Ansellwan/DeepSeekHarness-Session-Delete/issues)

**English** | [Simplified Chinese](#简体中文)

---

## English

DeepSeek Harness has archive, rename and fork — but no way to **delete** a conversation. This plugin adds the missing red **Delete session** row to every session's `⋯` menu, with a confirmation dialog in front of it. It deletes for real: no hidden leftovers that quietly come back.

 

### Install

**Primary tested target: the DeepSeek Harness desktop app.** The browser-form web profile (`dsh web`) is expected to work — the plugin uses only web-surface APIs and has no desktop-only calls — but it has **not been separately tested**; web users try it at their own risk and are welcome to report back.
