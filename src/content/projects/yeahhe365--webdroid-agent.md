---
repo: "yeahhe365/WebDroid-Agent"
name: "WebDroid-Agent"
description: "Browser-based Android phone agent using WebADB/WebUSB and OpenAI-compatible vision models"
originalDescription: "Browser-based Android phone agent using WebADB/WebUSB and OpenAI-compatible vision models"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/yeahhe365/WebDroid-Agent"
homepage: "https://webdroid-agent.pages.dev/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["adb", "android", "android-automation", "autoglm", "openai-compatible", "phone-agent", "react", "vision-language-model", "vite", "webadb"]
stars: 119
forks: 22
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-05-20T14:58:35Z"
lastCommitAt: "2026-12-15T09:51:32Z"
lastReleaseAt: "2026-11-08T19:45:25Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 73
undervaluedScore: 27
maintainers: ["yeahhe365"]
openGraphImageUrl: "https://opengraph.githubassets.com/a3e8aacc24b2d4d46e07cb8f550f4d4df6028123a376eaf24f70548c322d5969/yeahhe365/WebDroid-Agent"
---

# WebDroid Agent

WebDroid Agent is an experimental Android phone agent centered on the browser. When deployed statically, it runs entirely on the frontend; when deployed with Docker, it additionally enables a local Node API proxy, so model requests are forwarded through the container instead of being sent cross-origin directly from the browser. It connects to Android devices in the browser via WebUSB/WebADB, captures the phone screen and sends it to OpenAI-compatible vision models, then parses, validates, and executes the controlled actions returned by the model through ADB.

The project's goal is not to replace humans in long-term management of a phone, but to provide an experimental environment in which the "vision model + phone control" pipeline can be quickly validated in a local browser.

[Online demo](https://webdroid-agent.pages.dev/) · [English version](https://github.com/yeahhe365/WebDroid-Agent/blob/HEAD/README.en-US.md) · [Tango / WebADB](https://github.com/yume-chan/ya-webadb)
