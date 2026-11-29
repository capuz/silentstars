---
repo: "Vicious-Cycle/shirdal"
name: "shirdal"
description: "🦅 Shirdal (Griffin) — a fast, transport-agnostic, context-first Python framework for Telegram Bot API and native MTProto 2.0."
readmeQualityOk: true
url: "https://github.com/Vicious-Cycle/shirdal"
homepage: "https://pypi.org/project/shirdal/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["framework", "python-library", "telegram", "telegram-bot-api-client", "telegram-fix", "telegrambot"]
stars: 14
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-11-25T20:05:42Z"
lastCommitAt: "2026-11-29T12:28:07Z"
lastReleaseAt: "2026-11-27T11:21:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 51
maintainers: ["Vicious-Cycle"]
openGraphImageUrl: "https://opengraph.githubassets.com/1055f9728617235efc36c7257319106be04ce8a14746f102c2f8c966444b3a07/Vicious-Cycle/shirdal"
---

**One Python Framework for Telegram Bots and Userbots**

[Documentation](https://vicious-cycle.github.io/shirdal/) • [Benchmarks](https://github.com/Vicious-Cycle/shircrypt#benchmarks) • [Download Docs (.md)](https://vicious-cycle.github.io/shirdal/shirdal-docs.md) • [فارسی](https://github.com/Vicious-Cycle/shirdal/blob/HEAD/README.fa.md)

---

## Shirdal

> Modern, context-first asynchronous framework for Telegram Bot API 10.5 and Native MTProto 2.0 in Python

Write your handlers once and run them on the **Bot API**, a **Native MTProto 2.0** client, or **both at the same time** via `HybridAdapter` — with full support for Bot API 10.5 (colored buttons, custom emoji, rich messages, live draft streaming) and 50MB+ MTProto uploads.

```python
import os
from shirdal import BotAPIAdapter, Context, F, Router, Shirdal

router = Router("main")

@router.on_command("start")
async def start(ctx: Context) -> None:
    reply_ctx = await ctx.ask("What is your name?", timeout=60, filters=F.text)
    await reply_ctx.reply(f"Hello <b>{reply_ctx.text}</b>!")

if __name__ == "__main__":
    bot = Shirdal(BotAPIAdapter(os.environ["BOT_TOKEN"]))
    bot.include_router(router)
    bot.run()
```
