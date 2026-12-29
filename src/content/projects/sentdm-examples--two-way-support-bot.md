---
repo: "sentdm-examples/two-way-support-bot"
name: "two-way-support-bot"
description: "Two-way messaging support bot with human handoff on the Sent API (Python)"
readmeQualityOk: true
url: "https://github.com/sentdm-examples/two-way-support-bot"
homepage: "https://docs.sent.dm"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["customer-support", "fastapi", "python", "sent", "sms", "support-bot", "webhooks", "whatsapp", "chatbot", "example"]
stars: 5
forks: 4
openIssues: 10
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-11-30T18:31:05Z"
lastCommitAt: "2026-12-29T11:26:21Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 69
undervaluedScore: 26
maintainers: ["parv15", "mdabydeen", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/cf1cf421e3ba6af28748e7bac7b938a4023ef244d275abfbb7b19df55a31f389/sentdm-examples/two-way-support-bot"
---

# Two way support bot

A two way SMS and WhatsApp support bot with human handoff, in Python and FastAPI, built on the [Sent](https://sent.dm) API. A keyword bot answers from one file: opening hours, shipping, returns, subscriptions, grind sizes and order status by order number. When the customer asks for a person, the topic needs one, a refund is above a limit, the customer asks to cancel an order or the bot misses twice in a row, the thread goes to a waiting list, the bot goes quiet on it and a staff member takes over in a web console. There is no language model, so every reply is a line you can read. The sample shop is fictional (Harbor Coffee Roasters) and you can run the whole thing offline with `python scripts/demo.py`, no account and no key.

**Use it as a starting point if you need:**

- a text support line for a small shop, where a person answers what the bot cannot
- a webhook receiver that checks the signature and the replay window, claims each event id once and sends one reply per inbound message
- the WhatsApp 24 hour window, STOP and quiet hours handled in code, with the refusal reason shown to the staff member
