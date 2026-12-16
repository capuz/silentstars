---
repo: "dsh-plugin-collection/dsh-later"
name: "dsh-later"
description: "Add scheduled sending to DSH: type a sentence, and it is sent automatically as you at the chosen time, even if the web page is closed. Scheduled send / scheduled reminder / delayed send. | Scheduled send for DSH: type now, delivered as you at the time you pick — even with the page closed."
originalDescription: "给 DSH 加上定时发送：输入一句话，到点自动以你的身份送出，关掉网页也准时触发。定时发送 / 定时提醒 / 延迟发送。｜ Scheduled send for DSH: type now, delivered as you at the time you pick — even with the page closed."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/dsh-plugin-collection/dsh-later"
homepage: "https://www.npmjs.com/package/dsh-later"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [75, 25]
topics: ["dsh-plugin", "deepseek-harness", "dsh", "reminder", "schedule", "timer", "session", "scheduled-send"]
stars: 9
forks: 2
openIssues: 0
closedIssues: 8
watchers: 0
contributors: 2
recentReleases: 9
createdAt: "2026-09-12T09:12:15Z"
lastCommitAt: "2026-12-16T02:07:24Z"
lastReleaseAt: "2026-10-29T11:13:01Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 66
maintainers: ["WuJiaoJue"]
openGraphImageUrl: "https://opengraph.githubassets.com/ceccc107649904fa9e534945534edfc04292f4efac13cf65cd1f83454871f75e/dsh-plugin-collection/dsh-later"
---

# dsh-later — in-session scheduled message plugin

**Chinese** | [English](https://github.com/dsh-plugin-collection/dsh-later/blob/HEAD/README.en.md)

> Set reminders for yourself in DSH: **set by the user, received in the current conversation, server-driven, cross-device**. Messages arrive on time, even if you have closed the web page.

**`/later` delayed send**: no panel needed. Type one line in the input box and it will be sent later as you. (Demo: type `/later +5s` / `+3m` / `+1h20m` character by character, press Enter, and a countdown starts. The `+5s` message is actually delivered when due.)

---

## Quick start

### Supported DSH kernels

All **16 generations** from `0.1.2-rc.1` to `0.3.0-rc.1` are supported. Per-generation verification (breaking changes and adaptations, real GUI screenshot matrix) is in [`docs/verification.md`](https://github.com/dsh-plugin-collection/dsh-later/blob/HEAD/docs/verification.md).
