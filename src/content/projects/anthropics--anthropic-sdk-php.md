---
repo: "anthropics/anthropic-sdk-php"
name: "anthropic-sdk-php"
description: "Access to Anthropic's safety-first language model APIs in PHP"
readmeQualityOk: true
url: "https://github.com/anthropics/anthropic-sdk-php"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
stars: 200
forks: 62
openIssues: 8
closedIssues: 16
watchers: 4
contributors: 21
recentReleases: 0
createdAt: "2025-08-25T23:19:47Z"
lastCommitAt: "2026-11-30T19:28:52Z"
lastReleaseAt: "2026-04-07T17:53:21Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 91
undervaluedScore: 41
maintainers: ["anthropic-sdks-writer[bot]", "tomer-ant", "craigie-ant"]
openGraphImageUrl: "https://opengraph.githubassets.com/d7c3fea98c941440a8a06895ae46c4f36db4ecbc2029735989b134a5d38424eb/anthropics/anthropic-sdk-php"
---

# Anthropic SDK for PHP

The Anthropic SDK for PHP provides access to the [Claude API](https://docs.anthropic.com/en/api/) from PHP applications.

## Documentation

Full documentation is available at **[platform.claude.com/docs/en/api/sdks/php](https://platform.claude.com/docs/en/api/sdks/php)**.

## Installation

```sh
composer require "anthropic-ai/sdk:^1.15.0"
```

The SDK needs a [PSR-18](https://www.php-fig.org/psr/psr-18/) HTTP client. If you don't have one installed, add Guzzle:

```sh
composer require guzzlehttp/guzzle
```

## Getting started

```php
<?php

use Anthropic\Client;
use Anthropic\Messages\Model;

$client = new Client(
  apiKey: getenv('ANTHROPIC_API_KEY') ?: 'my-anthropic-api-key'
);

$message = $client->messages->create(
  maxTokens: 1024,
  messages: [['role' => 'user', 'content' => 'Hello, Claude']],
  model: Model::CLAUDE_OPUS_5_5,
);

var_dump($message->content);
```

## Requirements

PHP 8.1.0+

## Contributing

See [CONTRIBUTING.md](https://github.com/anthropics/anthropic-sdk-php/blob/HEAD/CONTRIBUTING.md).
