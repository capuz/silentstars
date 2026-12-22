---
repo: "efa2000/node-red-contrib-alice"
name: "node-red-contrib-alice"
description: "The module allows you to use Node-Red together with the Yandex.Alice voice assistant service (voice control of  Yandex smart home devices)"
originalDescription: "The module allows you to use Node-Red together with the Yandex.Alice voice assistant service (voice control of  Yandex smart home devices)"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/efa2000/node-red-contrib-alice"
language: "HTML"
languages: ["HTML", "TypeScript"]
languagePcts: [65, 23]
stars: 40
forks: 9
openIssues: 7
closedIssues: 46
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2019-11-08T08:18:59Z"
lastCommitAt: "2026-12-22T12:46:08Z"
lastReleaseAt: "2026-07-09T10:44:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 71
undervaluedScore: 32
maintainers: ["efa2000"]
openGraphImageUrl: "https://opengraph.githubassets.com/12a7d5c7c4363277071930b72f7bb615c7a5b1e15521cebdabc8cdd2e6227720/efa2000/node-red-contrib-alice"
---

# NodeRed Home (node-red-contrib-alice)

Integration of Node-RED with Yandex Smart Home. Connect any device from Node-RED to Alice voice assistant.

**Telegram:** [https://t.me/nodered_home_chat](https://t.me/nodered_home_chat) — support and discussion / support & discussion

**Site / Website:** [https://nodered-home.ru](https://nodered-home.ru)

---

## ⚠️ Only versions 3.0.0 and newer work

In October 2026, the service moved from Yandex Cloud to its own servers. The old command channel via **Yandex IoT Core** (MQTT), used by versions 2.x, has been disabled. Now **only plugin versions 3.0.0 and newer** work. They receive Alice's commands over WebSocket (`wss://ws.nodered-home.ru`, outgoing connection on the standard port 443).

**If Alice does not control devices** (she replies “device unavailable”, and devices don't turn on from the “Дом с Алисой” (“Home with Alice”) app), you most likely have version 2.x. Update the plugin.

**How to check the version:** Node-RED menu → **Manage palette** → **Nodes** tab → `node-red-contrib-alice`. The version is shown next to it.
