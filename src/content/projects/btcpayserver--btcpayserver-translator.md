---
repo: "btcpayserver/btcpayserver-translator"
name: "btcpayserver-translator"
description: "A command-line tool to translate BTCPay Server's UI text to multiple languages using OpenRouter AI service. Now enjoy BTCPay Server in your local languages."
readmeQualityOk: true
url: "https://github.com/btcpayserver/btcpayserver-translator"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["hacktoberfest"]
stars: 7
forks: 23
openIssues: 20
closedIssues: 13
watchers: 2
contributors: 21
recentReleases: 0
createdAt: "2025-09-11T14:01:23Z"
lastCommitAt: "2026-12-28T14:38:57Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 82
undervaluedScore: 80
maintainers: ["TChukwuleta", "comwanga", "alphan3231"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd9c6e768cfd7b3379da7d55de6dc89ba957a61d1d953dac46c078c2551bdac7/btcpayserver/btcpayserver-translator"
---

# BTCPay Server Translator

A command-line tool to translate BTCPay Server's UI text to multiple languages using OpenRouter AI service. Now enjoy BTCPay Server in your local languages. 

## Features

- Translates BTCPay Server's default English strings to any supported language
- Uses OpenRouter API with various AI models
- URL Support: Download translations directly from GitHub URLs
- Batch processing with configurable concurrency and rate limiting
- Secure configuration using environment variables
- Resume capability for interrupted translations
- Detailed logging and progress tracking

## Setup

### 1. Get an OpenRouter API Key

1. Go to [OpenRouter.ai](https://openrouter.ai/)
2. Sign up for an account
3. Get your API key from the dashboard

### 2. Configure Environment Variables

From the repository root, copy the example into the `Translator/` project directory:

```bash
cp Translator/env.example Translator/.env
```

Edit `Translator/.env` and set your API key. The translator reads `.env` from its working directory, so run the commands below from `Translator/`:
