---
repo: "mlocati/install-php-extensions"
name: "install-php-extensions"
description: "Easily install PHP extensions"
readmeQualityOk: true
url: "https://github.com/mlocati/install-php-extensions"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
stars: 34
forks: 2
openIssues: 1
closedIssues: 8
watchers: 3
contributors: 3
recentReleases: 10
createdAt: "2026-11-05T12:59:13Z"
lastCommitAt: "2026-12-15T23:44:52Z"
lastReleaseAt: "2026-11-17T23:05:20Z"
status: "newborn"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 97
undervaluedScore: 44
maintainers: ["mlocati", "Teko012", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/625c7235d0a5de64e28baaf2b17b8d205110b164d4ec64d5e38a315f3ca300aa/mlocati/install-php-extensions"
fundingLinks: ["GITHUB:https://github.com/mlocati", "CUSTOM:https://paypal.me/mlocati"]
---

# install-php-extensions

install-php-extensions (IPE) installs PHP extensions with a single command: it chooses a version of the extensions that is compatible with your PHP, installs the system packages they need, compiles them and enables them.

It works on:

- the official [Docker PHP images](https://hub.docker.com/_/php), both the Debian and the Alpine variants;
- Debian 9 (Stretch) or later, with PHP installed from the Debian packages or from the [repository of Ondřej Surý](https://packages.sury.org/php/);
- Ubuntu 16.04 or later, with PHP installed from the Ubuntu packages or from the packages of Ondřej Surý (his [PPA](https://launchpad.net/~ondrej/+archive/ubuntu/php) or his [repository](https://packages.sury.org/php/));
- Alpine Linux 3.15 or later, with PHP installed from the Alpine packages;
- [Wolfi](https://github.com/wolfi-dev) and the Chainguard images based on it, with PHP installed from the Wolfi packages (see [Wolfi](#wolfi));
- Enterprise Linux 8 or later (AlmaLinux, CentOS Stream, Oracle Linux, Red Hat Enterprise Linux, Rocky Linux), with PHP installed from the system packages (including their module streams) or from the…
