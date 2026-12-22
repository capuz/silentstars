---
repo: "OPerepadia/ocr-translator-extension"
name: "ocr-translator-extension"
description: "Extract and translate text from images or any area of a web page using local OCR"
readmeQualityOk: true
url: "https://github.com/OPerepadia/ocr-translator-extension"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [79]
topics: ["firefox-addon", "image-to-text", "ocr", "translation", "paddleocr", "screen-translator", "browser-extension", "llm"]
stars: 11
forks: 4
openIssues: 1
closedIssues: 4
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-07-29T18:29:47Z"
lastCommitAt: "2026-12-21T20:15:05Z"
lastReleaseAt: "2026-08-17T16:45:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 51
maintainers: ["OPerepadia"]
openGraphImageUrl: "https://opengraph.githubassets.com/e5f5c48019463eb48e27de9390fa7e29060184a50bbec4bfba6c130929a9ce14/OPerepadia/ocr-translator-extension"
---

# Screen OCR Translator

Browser extension that uses local OCR to extract text from images, comics, scans, or any area of a web page, and shows the translation in an overlay or a panel.

Text recognition runs locally in your browser. Translation uses Google Translate by default. You can also use DeepL (with your own API key) or any OpenAI-compatible LLM endpoint (local or remote).

## Install

## Features

- Select any area of a web page and translate it in place.
- Translate an image directly from the context menu.
- Auto-translate images on a page as you scroll through it.
- Translate a screen area live, such as hardcoded video subtitles.
- Run OCR locally in your browser with bundled [PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR) models.
- Wide language support with automatic script detection. See [supported languages](#text-recognition).
- Group recognized lines into speech bubbles and free-text regions with a [local layout model](https://github.com/OPerepadia/ocr-translator-extension/blob/HEAD/docs/LAYOUT-GROUPING.md).
