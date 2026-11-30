---
repo: "currentai-org/alpha"
name: "alpha"
description: "Open-source chat app that answers with open models, cites its sources and shows each answer's provenance: who made the model, who ran it, and every hop. Self-host from signed images with deploy/setup.sh and Docker Compose, on your machine, your cloud or a provider you trust. Live at alpha.aipotluck.org."
readmeQualityOk: true
url: "https://github.com/currentai-org/alpha"
homepage: "https://alpha.aipotluck.org"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [74]
topics: ["ai-provenance", "apertus", "chat-ui", "chatbot", "current-ai", "open-source-ai", "open-weights", "public-ai", "public-interest-ai", "sovereign-ai"]
stars: 5
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-25T23:58:16Z"
lastCommitAt: "2026-11-30T15:07:15Z"
lastReleaseAt: "2026-11-30T02:07:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 54
maintainers: ["justinstimatze"]
openGraphImageUrl: "https://opengraph.githubassets.com/2290ee2cd0782b925a7eb6fc975d69978ed3c2407ad18b74643bae4890034619/currentai-org/alpha"
discussionCount: 0
---

# Alpha

Alpha is an open-source chat app that answers with open models, cites its sources, and shows how each
answer was made. You can run it on your own machine, in your own cloud account, or with a model provider
you trust. It is the code that serves [alpha.aipotluck.org](https://alpha.aipotluck.org), part of
[AI Potluck](https://aipotluck.org).

Each answer records its provenance: the organisation that made the model, the host that ran it, and every
hop the request took. The maker and the host are often different organisations, so Alpha records both.

The app is SvelteKit, forked from Hugging Face's [chat-ui](https://github.com/huggingface/chat-ui). A
separate Python service runs longer agent tasks in sandboxes.

These terms appear throughout the code and this page:

- A **lane** is one route to a model: the main gateway, Hugging Face's router, or Mistral's API.
- **Auto** is the model-picker option that chooses a model for each message.
- The **X-ray** is the panel that shows how an answer was produced. It opens from the pill under the
  composer.
