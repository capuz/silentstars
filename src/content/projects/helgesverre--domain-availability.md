---
repo: "HelgeSverre/Domain-Availability"
name: "Domain-Availability"
description: "A PHP Class used to check if a domain has been registered"
readmeQualityOk: true
url: "https://github.com/HelgeSverre/Domain-Availability"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
stars: 264
forks: 135
openIssues: 0
closedIssues: 35
watchers: 23
contributors: 16
recentReleases: 0
createdAt: "2014-07-21T19:54:20Z"
lastCommitAt: "2026-12-26T20:37:20Z"
lastReleaseAt: "2019-03-19T11:00:34Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 99
undervaluedScore: 25
maintainers: ["HelgeSverre"]
openGraphImageUrl: "https://opengraph.githubassets.com/57119bd6188fb8031a2b2e2c3218e2a5934f1df36aa984d3163c8a5ba056fa8a/HelgeSverre/Domain-Availability"
---

# Domain Availability

A PHP library used to check domain name availability.

## ⚠️ READ THIS, SERIOUSLY:

This is not a reliable way to check for domain availability on a large or even a medium scale, this will not handle your "webhosting business" or anything that requires a high level of data accuracy, if you need something like that, please use [WhoAPI](https://whoapi.com/documentation/api/domain-availability) or [Namecheap's API](https://www.namecheap.com/support/api/intro.aspx).

And no, I did **not build nor do i support** the WordPress plugin that is being sold on CodeCanyon which uses this package under the hood.

## Install
```bash
composer require helgesverre/domain-availability
```
Requires PHP 8.1 or higher.

## Usage

```php
<?php

require './vendor/autoload.php';

use Helge\Loader\JsonLoader;
use Helge\Client\SimpleWhoisClient;
use Helge\Service\DomainAvailability;

$whoisClient = new SimpleWhoisClient();
$dataLoader = new JsonLoader("path/to/servers.json");

$service = new DomainAvailability($whoisClient, $dataLoader);

if ($service->isAvailable("helgesverre.com")) {
    echo "Domain is available";
} else {
    echo "Domain is already taken!";
}

```
