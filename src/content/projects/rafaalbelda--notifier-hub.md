---
repo: "rafaalbelda/notifier_hub"
name: "notifier_hub"
description: "HomeAssitant Notifier Hub"
readmeQualityOk: true
url: "https://github.com/rafaalbelda/notifier_hub"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["alexa", "custom-component", "hacs", "home-assistant", "notifications", "tts", "integration"]
stars: 39
forks: 1
openIssues: 2
closedIssues: 3
watchers: 2
contributors: 3
recentReleases: 3
createdAt: "2026-05-27T20:47:25Z"
lastCommitAt: "2026-12-13T18:18:22Z"
lastReleaseAt: "2026-12-06T22:44:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 77
undervaluedScore: 25
maintainers: ["rafaalbelda", "mzspicoli"]
openGraphImageUrl: "https://opengraph.githubassets.com/5fe55da8b3a544648a1da2bd8520cbe421fc54f17278f5288cb531daac10de2f/rafaalbelda/notifier_hub"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/rafaalbelda"]
---

# Notifier Hub for Home Assistant

[English](https://github.com/rafaalbelda/notifier_hub/blob/HEAD/README.md) | [Espanol](https://github.com/rafaalbelda/notifier_hub/blob/HEAD/README.es.md) | [Configuration](https://github.com/rafaalbelda/notifier_hub/blob/HEAD/CONFIG.md) | [Examples](https://github.com/rafaalbelda/notifier_hub/blob/HEAD/SAMPLES.md)

Home Assistant custom integration for centralizing and intelligently routing notifications across text services, persistent notifications, Alexa TTS, Google/Cast TTS, phone calls, Home Assistant alerts, and Auto Volume controls.

It is a native integration conversion of the AppDaemon app [`Centro Notifiche`](https://github.com/caiosweet/Package-Notification-HUB-AppDaemon) / [`Notifier`](https://github.com/jumping2000/notifier). It keeps compatibility with the legacy `notifier` event, but new automations should use the `notifier_hub.send` service.
