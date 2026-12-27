---
repo: "AxT-Team/AxTBot"
name: "AxTBot"
description: "AxTBot, developed based on the QQ official API"
originalDescription: "基于QQ官方API开发的AxTBot"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/AxT-Team/AxTBot"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["atbot", "qq-bot", "hypixel", "python", "axtbot"]
stars: 9
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2022-11-26T14:44:48Z"
lastCommitAt: "2026-12-27T07:47:40Z"
lastReleaseAt: "2026-08-24T12:37:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 71
undervaluedScore: 35
maintainers: ["Shanshui2024", "Shanshui2023"]
openGraphImageUrl: "https://opengraph.githubassets.com/d37fabb8d76aba9f13f28490dd596f7615e47fcd41c335b100fa519eeaee7737/AxT-Team/AxTBot"
---

AxTBot v2.2 is built on FastAPI and receives events through the QQ Open Platform's Webhook. The framework verifies requests and parses messages, then hands each event to the matching plugin. You can start with a single command:

```python
from app import on_command
from app.classes import Message, PluginMetadata

__meta__ = PluginMetadata(name="ping", version="1.0.0")

@on_command("ping")
async def ping(event: Message):
    await event.reply("pong")
```

Save this code as `plugins/ping/__init__.py`. When AxTBot starts, it automatically loads this plugin. After connecting to QQ, @mention the bot in a group and send `/ping`, and it will reply `pong`.

## Quick Start

Prepare **Python 3.11 or later**, Git, and [uv](https://docs.astral.sh/uv/getting-started/installation/), and create a bot on the QQ Open Platform to get an AppID and Bot Secret.

### 1. Download the project and install dependencies

```sh
git clone https://github.com/AxT-Team/AxTBot.git
cd AxTBot
uv sync
```

`uv sync` creates the project's virtual environment and installs dependencies. Run all subsequent commands from the repository root.
