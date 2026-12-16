---
repo: "FriendsOfFlarum/byobu"
name: "byobu"
description: "Well integrated, advanced private discussions for your Flarum forum."
readmeQualityOk: true
url: "https://github.com/FriendsOfFlarum/byobu"
homepage: "https://discuss.flarum.org/d/4762-flagrow-by-bu-well-integrated-advanced-private-discussions"
language: "PHP"
languages: ["PHP"]
languagePcts: [71]
topics: ["flarum", "flarum-extension", "private-discussions", "flagrow", "hacktoberfest"]
stars: 59
forks: 32
openIssues: 8
closedIssues: 112
watchers: 4
contributors: 27
recentReleases: 0
createdAt: "2016-11-15T13:43:08Z"
lastCommitAt: "2026-12-16T09:08:35Z"
lastReleaseAt: "2020-04-01T21:43:32Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "funded", "fork_magnet"]
healthScore: 86
undervaluedScore: 57
maintainers: ["imorland", "flarum-bot", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad4d9b90e8d9ee83cf109278128ec92e5445037a0985853502da4630067b4544/FriendsOfFlarum/byobu"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/fof"]
---

# Byōbu by FriendsOfFlarum

Private discussions for your forum. Allows you to select specific recipients for your discussions.

## Goals

- Create discussions only specific users or groups can participate in.
- Force new posts in these private discussions to show real-time.

## Installation
```php
composer require fof/byobu:"*"
```

## Updating
```php
composer update fof/byobu
php flarum migrate
php flarum cache:clear
```

## Configuration

Enable the extension under the extensions tab in the admin area.

Make sure you configure the private discussions permission on the Admin Permissions tab to your needs;

- Create private discussions with users
- Create private discussions with groups
- Create private discussions with blockers
- Edit recipient users of private discussions
- Edit recipient groups of private discussions

## Notifications

Browser alert and email notifications are available for `user` recipients of private discussions for:

- Private discussion started
- Private discussion replied
- User added to private discussion
- User left the private discussion

Notifications for `group` recipients are available for:

- Private discussion started
- Private discussion replied
