---
repo: "FriendsOfFlarum/webhooks"
name: "webhooks"
description: "Flarum with outgoing webhooks"
readmeQualityOk: true
url: "https://github.com/FriendsOfFlarum/webhooks"
language: "PHP"
languages: ["PHP"]
languagePcts: [81]
stars: 24
forks: 17
openIssues: 10
closedIssues: 32
watchers: 3
contributors: 14
recentReleases: 0
createdAt: "2018-11-30T01:22:06Z"
lastCommitAt: "2026-12-29T22:53:17Z"
lastReleaseAt: "2023-06-01T16:34:42Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "funded", "fork_magnet"]
healthScore: 79
undervaluedScore: 50
maintainers: ["imorland", "flarum-bot", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/03415256da3f8d2317554204451303fae30b6e889f3b06dfa403d855a2486a99/FriendsOfFlarum/webhooks"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/fof"]
---

# FriendsOfFlarum Webhooks

 [](https://packagist.org/packages/fof/webhooks) [](https://opencollective.com/fof/donate) [](https://dsevilla.dev/donate)

A [Flarum](http://flarum.org) extension that allows you to integrate Flarum with external services via webhooks. Automatically notify Discord, Slack, and Microsoft Teams when events happen on your forum.

### Installation

Install manually with composer:

```sh
composer require fof/webhooks
```

### Updating

```sh
composer update fof/webhooks
```

### Usage

#### Add a Webhook

- Open **FoF Webhooks** in the admin panel and click **Add webhook**.
- Choose the service, and paste the **Webhook URL** it gave you.
- Turn on the events to send a message for (e.g., Discussions: Started, Posts: Posted, Users: Registered).
- Optionally, choose what to include and how messages look, then click **Add webhook**.

#### Getting Webhook URLs

#### Discord
1. Go to a Discord channel settings.
2. Select **Integrations** -> **Webhooks**.
3. Click **New Webhook**.
4. Customize the name (can be overridden by extension settings).
5. Copy the generated **Webhook URL**.
