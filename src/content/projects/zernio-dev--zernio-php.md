---
repo: "zernio-dev/zernio-php"
name: "zernio-php"
description: "Official PHP SDK for Zernio: posting, inbox, ads, analytics, SMS/WhatsApp/calls and conversions"
readmeQualityOk: true
url: "https://github.com/zernio-dev/zernio-php"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
stars: 5
forks: 2
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-02-03T16:15:37Z"
lastCommitAt: "2026-12-30T10:55:32Z"
lastReleaseAt: "2026-12-30T10:55:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 88
maintainers: ["github-actions[bot]", "mikipalet"]
openGraphImageUrl: "https://opengraph.githubassets.com/6897dd44a463397a2a456768770391d66920e2e83945edded3d93a98abf47246/zernio-dev/zernio-php"
postedAt: "2026-12-09T17:23:28.094Z"
---

# Zernio

Use [API v2](https://api.zernio.com/v2) for new integrations. See the [v2 operations](https://zernio.com/openapi-v2.json).

## Installation

### Requirements

PHP 8.1 and later.

### Composer

```bash
composer require zernio-dev/zernio-php
```

Use the `Zernio\` namespace. The legacy `Late\` namespace is auto-aliased on load for backwards compatibility.

## v2

Use the Zernio API v2 (`https://api.zernio.com/v2`) under the `Zernio\V2` namespace. It uses the same API key as v1, and the v1 classes below are unchanged.

### Create the client

```php
<?php
require_once(__DIR__ . '/vendor/autoload.php');

use Zernio\V2\Client\ZernioV2Client;

$v2 = new ZernioV2Client(['apiKey' => getenv('ZERNIO_API_KEY')]);
```

Options: `apiKey` (required), `baseUrl` (default `https://api.zernio.com/v2`), `timeout` in seconds (default 60) and `handler` (a Guzzle handler, for tests or proxies). Every request sends `User-Agent: zernio-php/<version> (v2)`.

`$v2->api(SomeApi::class)` returns a generated `Zernio\V2\Api\*` class wired to this client.
