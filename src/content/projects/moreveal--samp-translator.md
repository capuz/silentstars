---
repo: "moreveal/samp-translator"
name: "samp-translator"
description: "A real-time localization engine for SA-MP. Read chat, dialogs, and on-screen text in your language, and reply in the server's language."
readmeQualityOk: true
url: "https://github.com/moreveal/samp-translator"
homepage: "https://github.com/moreveal/samp-translator/releases/latest"
language: "Rust"
languages: ["Rust", "C++"]
languagePcts: [62, 21]
topics: ["asi-plugin", "chat-translation", "cpp", "deepl", "game-translation", "google-translate", "gta-modding", "gta-san-andreas", "gtasa", "machine-translation"]
stars: 10
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2022-05-15T10:06:16Z"
lastCommitAt: "2026-12-28T12:15:24Z"
lastReleaseAt: "2026-12-28T12:15:37Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 85
maintainers: ["moreveal", "siwode1"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/492449603/28106ca9-062b-472f-9950-77f4543af82c"
---

**English** · [Русский](https://github.com/moreveal/samp-translator/blob/HEAD/README.ru.md)

# SAMP Translator 2.2

**Read chat in your language. Preview your reply right below the chat box.**

Choose a translation service, connect your own OpenAI-compatible API<br>
or translate offline on your CPU.

[Online & API](#online-and-api) · [Translation modes](#translation-modes) · [Controls](#controls) · [Compatibility](#compatibility)

## Online and API

**Already have an API you like?** Choose **OpenAI Compatible** and enter your server URL and model. Providers beyond the ones below can work too. The endpoint needs to accept non-streaming OpenAI Chat Completions requests and return a supported response format. Online translation requires no model download.

**Want to start without a key?** Choose **YandexFree**. It needs neither a key nor a model ID. Availability depends on your network. You can also connect **Yandex Cloud**, **DeepL Free / Pro**, **Google Translate** or your own **LibreTranslate** server directly.
