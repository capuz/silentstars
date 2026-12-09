---
repo: "phpstan/phpstan-src"
name: "phpstan-src"
description: "PHPStan's source code. This is where development happens. Check https://github.com/phpstan/phpstan for the distribution repository."
readmeQualityOk: true
url: "https://github.com/phpstan/phpstan-src"
homepage: "https://phpstan.org/"
language: "PHP"
languages: ["PHP", "C++"]
languagePcts: [65, 34]
stars: 404
forks: 624
openIssues: 0
closedIssues: 0
watchers: 15
contributors: 495
recentReleases: 0
createdAt: "2019-11-03T16:55:20Z"
lastCommitAt: "2026-12-09T17:02:33Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 89
undervaluedScore: 42
maintainers: ["ondrejmirtes", "zonuexe", "janedbal"]
openGraphImageUrl: "https://opengraph.githubassets.com/3fb7fa74451b154e2438a376d458f3ae71118d840cbfa49479753858104afcd4/phpstan/phpstan-src"
---

# PHPStan - PHP Static Analysis Tool

---

This repository (`phpstan/phpstan-src`) is for PHPStan's development only. Head to [`phpstan/phpstan`](https://github.com/phpstan/phpstan) for the main README, or to [create an issue](https://github.com/phpstan/phpstan/issues/new/choose).

## Contributing

Any contributions are welcome.

### Installation

```bash
composer install
```

If you are using macOS and are using an older version of `patch`, you may have problems with patch application failure during `composer install`. Try using `brew install gpatch` to install a newer and supported `patch` version.

### Building

PHPStan's source code is developed on PHP 8.2. For distribution in `phpstan/phpstan` package and as a PHAR file, the source code is transformed to run on PHP 7.2 and higher.

Initially you need to run `composer install` in case you aren't working in a directory which was built before.

Afterward you can run the whole build including linting and coding standards:

```bash
make
```

### Running development version

You can also choose to run only part of the build. To analyse PHPStan by PHPStan itself, run:

```bash
make phpstan
```
