---
repo: "mhmda-83/telegram-link-enhancer"
name: "telegram-link-enhancer"
description: "Lightweight Chrome extension that automatically converts Telegram web links to deep links (tg://) for seamless desktop app integration"
readmeQualityOk: true
url: "https://github.com/mhmda-83/telegram-link-enhancer"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-08-22T10:26:53Z"
lastCommitAt: "2026-12-10T15:56:27Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 32
maintainers: ["mhmda-83"]
openGraphImageUrl: "https://opengraph.githubassets.com/f2a6934f2872c75333bb9fbc28e58c5581fc92079c1a08f6306f7ee838eeda9c/mhmda-83/telegram-link-enhancer"
---

# Telegram Link Enhancer

A lightweight Chrome extension that automatically converts Telegram web links (t.me, telegram.me, telegram.dog) to deep links (tg:// protocol) for seamless desktop app integration.

## Features

- **Universal Link Detection**: Monitors all web pages for Telegram links using efficient DOM observation
- **Real-time Conversion**: Automatically transforms web links to deep links without page refresh
- **Protocol Support**: Handles usernames, phone numbers, contact tokens, background themes, and channel invites
- **Performance Optimized**: Debounced mutation processing and minimal DOM queries
- **Zero Dependencies**: Pure JavaScript implementation with no external libraries
- **Privacy Focused**: Runs locally with no data collection or external API calls

## Technical Details

- **Content Script** injection with `document_start` timing for early DOM access
- **MutationObserver** API for dynamic content monitoring
- **Debounced Processing** (16ms) for optimal performance on dynamic sites
- **Memory Management** with proper cleanup and observer disconnection

## Supported URL Patterns

Mappings follow the official spec: https://core.telegram.org/api/links
