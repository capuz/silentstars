---
repo: "bibinprathap/whatsapp-chatbot"
name: "whatsapp-chatbot"
description: "WhatsApp ordering chatbot for Node.js. Build a shopping cart with numbered menus or optional OpenAI order extraction. Uses Baileys and SQLite."
readmeQualityOk: true
url: "https://github.com/bibinprathap/whatsapp-chatbot"
homepage: "https://bibinprathap.github.io/whatsapp-chatbot/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["ecommerce", "database", "ai-chatbot", "baileys", "chatbot", "customer-support", "ecommerce-automation", "ecommerce-website", "nodejs", "open-source"]
stars: 141
forks: 70
openIssues: 1
closedIssues: 3
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2021-06-11T06:15:58Z"
lastCommitAt: "2026-12-29T13:40:38Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 85
undervaluedScore: 32
maintainers: ["bibinprathap"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/375923910/aa9f5c47-5c23-4eff-95cb-6eec33c876b9"
---

# WhatsApp ordering chatbot

[Português do Brasil](https://github.com/bibinprathap/whatsapp-chatbot/blob/HEAD/README.pt-BR.md)

Build a WhatsApp shop with Node.js, Baileys and SQLite. Customers can pick products by number, add more items and send a delivery address. Enable OpenAI if you also want to turn messages like “Two apples and a milk” into a cart.

**[Try the browser demo](https://bibinprathap.github.io/whatsapp-chatbot/)** · [Run locally](#quick-start) · [Customize the menu](https://github.com/bibinprathap/whatsapp-chatbot/blob/HEAD/CUSTOMIZE.md) · [Watch the video](https://youtube.com/shorts/Rq6Fv2Gn44U)

| Customer sends | What happens |
| --- | --- |
| `Hi`, then `1` | The bot shows the menu and prices. |
| `2`, `2`, `1` | Two apples and one milk go into the cart. |
| `#`, then `10 Sample Street` | The bot shows an R$ 18.00 subtotal and asks how the customer wants to pay. |
| `Cash` | The bot summarizes the request and pauses for a human. |

Each entry above is a separate message. The browser demo simulates the cart with sample data. It never contacts WhatsApp or OpenAI.
