---
repo: "whgds1360/vk-to-tg-bot"
name: "vk-to-tg-bot"
description: "VK to TG Bot"
originalDescription: "VK to TG Bot"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/whgds1360/vk-to-tg-bot"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["python", "python-bot", "python3", "tg", "tgbot", "vk", "vk-api", "vk-bot", "vkapi", "vkontakte"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-06T16:33:52Z"
lastCommitAt: "2026-12-16T16:44:44Z"
lastReleaseAt: "2026-04-29T17:27:01Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 20
maintainers: ["whgds1360"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd664c2a45ba6c658f88d022062f9219cb1b91c117d8dd42cbdb037ce77345a1/whgds1360/vk-to-tg-bot"
---

# ⚠️Important note⚠️
## Since Telegram is blocked in Russia, the code requires an enabled VPN!

## Quick start

### 1️⃣ Create a VKontakte community

Any type. After creating it, go to **Manage** → **Settings** → the **«Работа с API»** tab.

### 2️⃣ Get the community token

Click **«Создать ключ»**, select the permissions you need (`разрешения на доступ к сообщениям` is sufficient), and copy the token you receive.

### 3️⃣ Configure the Long Poll API

Go to the **«Callback API»** -> **«Long Poll API»** tabs. Enable **Long Poll API** (version 5.199 or later).  
In the **«Типы событий»** section, be sure to check:

- Incoming message

> Make sure all events related to messages are enabled.

### 4️⃣ Copy the community ID

The ID is in the address bar of your community. If the address is `https://vk.com/club123456789`, the ID is `123456789`.

### 5️⃣ Get the target VK chat ID

Open the **chat or conversation** from which messages should be forwarded.  

### 6️⃣ Create a Telegram bot

Message [@BotFather](https://t.me/BotFather) the command `/newbot`, then choose a name and username. After creation, you will receive a **bot token**. Save it.
