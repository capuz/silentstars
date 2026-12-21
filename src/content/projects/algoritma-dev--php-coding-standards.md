---
repo: "algoritma-dev/php-coding-standards"
name: "php-coding-standards"
description: "A usefull PHP Coding Standard for your projects, based on PHPStan, PHP CS Fixer and Rector."
readmeQualityOk: true
url: "https://github.com/algoritma-dev/php-coding-standards"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 1
createdAt: "2025-12-04T10:52:37Z"
lastCommitAt: "2026-12-21T11:00:44Z"
lastReleaseAt: "2026-12-21T10:31:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 60
maintainers: ["raffaelecarelle", "lucafuser", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/37c5d885ff68486547b900212042e5d2a57b2631142e578bbd880b4df090539b/algoritma-dev/php-coding-standards"
---

# Algoritma PHP Coding Standard

| Version | PHP version supported |
|-------- |-----------------------|
| 3.0     | >= 8.1                |

## Installation

To install the coding standard, run the following command:

```
$ composer require --dev algoritma/php-coding-standards
```

When you install it, a plugin will ask you some questions to setup your project automatically.

The installer will add the `.php-cs-fixer.dist.php`, `rector.php`, `phpstan.neon` and `phpstan-algoritma-config.php` files in your project root directory. You can then edit them manually if you need to make any changes.

The CS config will be configured to find your project files using composer autoload sources. Only `psr-0`, `psr-4` and `classmap` autoloads are supported.

In a Magento project (a `bin/magento` file in the project root) the `generated/` directory is left out, because Magento writes it at runtime. If its `composer.json` has no `php` requirement, `rector.php` sets the PHP version explicitly to the one running composer, as `withPhpSets()` would stop without it.

The installer will also add these scripts in your `composer.json`;
