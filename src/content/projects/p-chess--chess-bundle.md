---
repo: "p-chess/chess-bundle"
name: "chess-bundle"
description: "A bundle to integrate Chess library into Symfony applications"
readmeQualityOk: true
url: "https://github.com/p-chess/chess-bundle"
language: "PHP"
languages: ["PHP"]
languagePcts: [84]
topics: ["php", "chess", "bundle", "symfony-bundle"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 2
recentReleases: 2
createdAt: "2021-04-05T07:11:34Z"
lastCommitAt: "2026-12-18T09:58:26Z"
lastReleaseAt: "2026-12-18T09:58:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 76
undervaluedScore: 49
maintainers: ["garak"]
openGraphImageUrl: "https://opengraph.githubassets.com/55541a54e2a9dc4648a772c73241207084e3ca818dd12acd63dad540b3c79a6e/p-chess/chess-bundle"
---

# ChessBundle

## Installation

Run `composer require p-chess/chess-bundle`

## Local development

This project is designed to run inside Docker via `docker compose`, with helper targets in `Makefile`.

## Configuration

Create a service that extends `PChess\ChessBundle\HtmlOutput` and
implement the required methods.
You probably want to inject Symfony's router service here and use it
to return the required URLs.
Note that each route can be provided with an identifier for your game.

Create a configuration file, and use content like the following:

```yaml
# config/packages/chess.yaml
chess:
    output_service: App\YourOutputService
```

This is an example of how routes can be defined (using an "id" parameter as an identifier):
