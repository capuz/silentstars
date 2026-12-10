---
repo: "Ralle1976/Autoit-WebView2-UDF"
name: "Autoit-WebView2-UDF"
description: "Native Microsoft Edge WebView2 integration for AutoIt3 applications using direct COM interface"
readmeQualityOk: true
url: "https://github.com/Ralle1976/Autoit-WebView2-UDF"
language: "AutoIt"
languages: ["AutoIt", "JavaScript"]
languagePcts: [63, 31]
topics: ["autoit", "browser", "edge", "udf", "webview2", "windows"]
stars: 5
forks: 1
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-12-24T13:03:00Z"
lastCommitAt: "2026-12-10T18:04:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 55
maintainers: ["Ralle1976"]
openGraphImageUrl: "https://opengraph.githubassets.com/32d3519e7a2d158e122e9f86eccbe6be341327892ba681226bbeaed2761a50ae/Ralle1976/Autoit-WebView2-UDF"
---

# WebView2 UDF for AutoIt3

Native Microsoft Edge WebView2 integration for AutoIt3 applications using direct COM interface.

## Overview

This UDF enables embedding modern web content into AutoIt3 GUI applications using the Microsoft Edge WebView2 control (Chromium engine). The implementation uses direct COM interface to WebView2Loader.dll without third-party ActiveX dependencies.

## Features

- **Native COM Implementation**: Direct interface to WebView2 via WebView2Loader.dll
- **Chromium Engine**: Full HTML5, CSS3, ES6+ support
- **Modern Framework Support**: React, Vue, Angular compatible
- **JavaScript Integration**: Polling-based bidirectional communication
- **Script Injection**: Inject JavaScript into every document via `_WebView2_AddScriptToExecuteOnDocumentCreated` — read values from pages that never call `postMessage`
- **Page Interaction**: Wait for an element, read its text, value, attribute or property, fill form fields and click — eight functions (`_WebView2_WaitForElement`, `_WebView2_SetElementValue`, `_WebView2_ClickElement`, …) that quote what they pass to the page and report what the page answers
- **New Windows**: Decide what a `window.open()` or…
