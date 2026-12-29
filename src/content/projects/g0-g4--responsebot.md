---
repo: "G0-G4/ResponseBot"
name: "ResponseBot"
description: "auto-responder for reviews on marketplaces"
originalDescription: "автоответчик на отзывы на маркетплейсах"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/G0-G4/ResponseBot"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["autoresponder", "avito", "ozon", "wildberries"]
stars: 20
forks: 1
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2023-10-04T21:39:44Z"
lastCommitAt: "2026-12-29T10:25:37Z"
lastReleaseAt: "2024-03-03T20:21:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 42
maintainers: ["G0-G4"]
openGraphImageUrl: "https://opengraph.githubassets.com/5a2fce9e960652356b9e273eba4f6d6071a2d0076163e70fcbf0de576997129d/G0-G4/ResponseBot"
---

# ResponseBot

ResponseBot is a command-line utility for automating replies to reviews on online marketplaces. The source code is open under [WTFPL v2](https://github.com/G0-G4/ResponseBot/blob/HEAD/LICENSE). A separate project with a web interface is [Responder](https://github.com/G0-G4/responder).

---

## About

A command-line program for automating replies to reviews on Wildberries, Ozon and Avito, including Avito chats.

## Installation and Running

You need Python 3.12 and `uv` to run it. Install the dependencies from the project root.

```sh
uv sync --locked
uv run --locked python main.py --help
```

For a trial run with Wildberries, save your template file to `settings/list.json` and pass your token.

```sh
uv run --locked python main.py --wildberries --apikey "<токен>" --dry-run --csv --fromlist --file settings/list.json
```

With `--dry-run`, the program reads reviews and generates replies but skips sending them. With the `--csv` parameter, results are saved to `answers.csv`. To send replies, run the command without `--dry-run`.
