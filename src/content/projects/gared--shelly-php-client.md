---
repo: "Gared/shelly-php-client"
name: "shelly-php-client"
description: "PHP client for Shelly devices"
readmeQualityOk: true
url: "https://github.com/Gared/shelly-php-client"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["php", "library", "client", "shelly"]
stars: 10
forks: 1
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2021-01-24T12:24:11Z"
lastCommitAt: "2026-12-05T12:31:10Z"
lastReleaseAt: "2024-09-05T19:09:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 97
undervaluedScore: 49
maintainers: ["Gared", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ecf774c942b5156c89dc7b7fd13a6a04357b323534ae70e7999bd5ac835f61d0/Gared/shelly-php-client"
discussionCount: 0
---

# shelly-php-client 

You can use this library to access the HTTP API of a Shelly device.
You can find the official API documentation [here](https://shelly-api-docs.shelly.cloud). 

## Installation

Use composer
```gitattributes
composer require gared/shelly-php-client
```

## Getting started

### Configure client

```php
$client = new \ShellyClient\HTTP\Client('http://192.168.1.10');
```

If you have configured login credentials you have to create the client like this:
```php
$client = new \ShellyClient\HTTP\Client('http://shellyuser:secret@192.168.1.10');
```
