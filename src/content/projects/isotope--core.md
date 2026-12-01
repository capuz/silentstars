---
repo: "isotope/core"
name: "core"
description: "Core repository of Isotope eCommerce, an eCommerce extension for Contao Open Source CMS"
readmeQualityOk: true
url: "https://github.com/isotope/core"
homepage: "https://isotopeecommerce.org"
language: "PHP"
languages: ["PHP"]
languagePcts: [92]
stars: 139
forks: 106
openIssues: 79
closedIssues: 2178
watchers: 27
contributors: 65
recentReleases: 0
createdAt: "2011-12-23T19:35:54Z"
lastCommitAt: "2026-12-01T09:10:23Z"
lastReleaseAt: "2014-08-26T08:08:14Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded", "fork_magnet"]
healthScore: 98
undervaluedScore: 51
maintainers: ["aschempp", "zonky2"]
openGraphImageUrl: "https://opengraph.githubassets.com/efa860ed2c55046112dd37a3fb3eca3c03cfaf74771e460435a5a726177fcea0/isotope/core"
fundingLinks: ["GITHUB:https://github.com/terminal42", "KO_FI:https://ko-fi.com/terminal42", "CUSTOM:https://circle.isotopeecommerce.org"]
---

# Isotope eCommerce

Isotope is an eCommerce platform built for the Contao Open Source CMS platform and takes advantage of all it has to offer.
It is built for flexibility, extendability and is international-friendly, much like Contao itself. 

Visit [www.isotopeecommerce.org][website] to learn more.

## Installation

Choose the installation method that matches your workflow!

### Installation via Contao Manager

Search for `isotope/isotope-core` in the Contao Manager and add it
to your installation. Apply changes to update the packages.

### Manual installation

Add a composer dependency for this bundle. Therefore, change in the project root and run the following:

```bash
composer require isotope/isotope-core
```

Depending on your environment, the command can differ, i.e. starting with `php composer.phar …` if you do not have
composer installed globally.

Then run `vendor/bin/contao-console contao:migrate` or apply the database migrations in the Contao Manager.
