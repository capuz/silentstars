---
repo: "zernio-dev/zernio-python"
name: "zernio-python"
description: "Zernio's Official Python SDK"
readmeQualityOk: true
url: "https://github.com/zernio-dev/zernio-python"
homepage: "https://zernio.com"
language: "Python"
languages: ["Python"]
languagePcts: [93]
stars: 12
forks: 4
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2025-12-11T17:56:11Z"
lastCommitAt: "2026-12-01T09:07:28Z"
lastReleaseAt: "2026-01-23T10:10:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 75
maintainers: ["github-actions[bot]", "Ooscaar", "PauGuirao"]
openGraphImageUrl: "https://opengraph.githubassets.com/f6832c487afb49a73a5948d99383a98acc329e6ab240df7cd39e862431e0c1d8/zernio-dev/zernio-python"
---

The official Python SDK for the [Zernio API](https://zernio.com) — schedule and publish social media posts across Instagram, TikTok, YouTube, LinkedIn, X/Twitter, Facebook, Pinterest, Threads, Bluesky, Reddit, Snapchat, Telegram, WhatsApp, and Google Business Profile with a single integration.

## Installation

```bash
pip install zernio-sdk
```

## Quick Start

```python
from zernio import Zernio

# Reads ZERNIO_API_KEY from environment (or pass explicitly)
client = Zernio()

# Publish to multiple platforms with one call
post = client.posts.create(
    content="Hello world from Zernio!",
    platforms=[
        {"platform": "twitter", "accountId": "acc_xxx"},
        {"platform": "linkedin", "accountId": "acc_yyy"},
        {"platform": "instagram", "accountId": "acc_zzz"},
    ],
    publish_now=True,
)

print(f"Published to {len(post['post']['platforms'])} platforms!")
```

## Configuration

```python
client = Zernio(
    api_key="your-api-key",  # Or set ZERNIO_API_KEY env var
    base_url="https://zernio.com/api",  # Optional, this is the default
    timeout=30.0,  # Optional, request timeout in seconds
)
```
