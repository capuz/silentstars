---
repo: "n30np14gu3/wormix-api"
name: "wormix-api"
description: "Wormix private server API"
readmeQualityOk: true
url: "https://github.com/n30np14gu3/wormix-api"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
stars: 12
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-06-13T14:53:52Z"
lastCommitAt: "2026-12-17T22:54:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 34
maintainers: ["n30np14gu3"]
openGraphImageUrl: "https://opengraph.githubassets.com/ac530b0d524d9d1005976161850c688e1b0dca652234892158e22def4995d7fb/n30np14gu3/wormix-api"
---

# WORMIX LOCAL SERVER API

## Install
```shell
composer install
php artisan key:generate
php artisan migrate
php artisan game:init
```

## Base configuration
Base configuration is [wormix.php](https://github.com/n30np14gu3/wormix-api/blob/HEAD/config/wormix.php)

## Api documentation
Postman API file is [wormix.postman_collection.json](https://github.com/n30np14gu3/wormix-api/blob/HEAD/resources/api/wormix.postman_collection.json)

## Files in resources/game
* [achievements.json](https://github.com/n30np14gu3/wormix-api/blob/HEAD/resources/game/achievements.json) - achievement thresholds, points and currency awards
* [achievement_bonus_items.json](https://github.com/n30np14gu3/wormix-api/blob/HEAD/resources/game/achievement_bonus_items.json) - selectable achievement bonus items
* [gifts.json](https://github.com/n30np14gu3/wormix-api/blob/HEAD/resources/game/gifts.json) - login sequence gifts
* [hats.json ](https://github.com/n30np14gu3/wormix-api/blob/HEAD/resources/game/gifts.json)- array of game hats
* [items.messages_ru.xml](https://github.com/n30np14gu3/wormix-api/blob/HEAD/resources/game/items.messages_ru.xml) - canonical names of items
*…
