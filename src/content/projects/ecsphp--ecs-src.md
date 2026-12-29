---
repo: "ecsphp/ecs-src"
name: "ecs-src"
description: "Development repository for ECS. Check https://github.com/ecsphp/ecs for the distribution repository."
readmeQualityOk: true
url: "https://github.com/ecsphp/ecs-src"
language: "Rust"
languages: ["Rust", "Go"]
languagePcts: [54, 40]
topics: ["coding-standard", "php"]
stars: 7
forks: 14
openIssues: 0
closedIssues: 24
watchers: 1
contributors: 48
recentReleases: 10
createdAt: "2026-05-03T22:11:01Z"
lastCommitAt: "2026-12-29T23:03:38Z"
lastReleaseAt: "2026-11-19T22:50:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine", "fork_magnet"]
healthScore: 99
undervaluedScore: 82
maintainers: ["TomasVotruba", "Arkounay", "enumag"]
openGraphImageUrl: "https://opengraph.githubassets.com/a55ba749dc2575c6df252747f2bc3142cefd45a9b72d75f060c4bfb7393b0098/ecsphp/ecs-src"
fundingLinks: ["GITHUB:https://github.com/TomasVotruba", "CUSTOM:https://www.paypal.me/rectorphp"]
---

# Easy Coding Standard - Development Repository

Source for [Symplify EasyCodingStandard (ECS)](https://github.com/easy-coding-standard/ecs). Code here is scoped, downgraded and deployed to [easy-coding-standard/ecs](https://github.com/easy-coding-standard/ecs), the package `composer require symplify/easy-coding-standard` installs.

- **Using ECS?** See the [user documentation](https://github.com/ecsphp/ecs-src/blob/HEAD/build/target-repository/README.md).
- **Contributing?** Read on.

Requires PHP `>=8.4`.

```bash
composer install

composer test         # PHPUnit tests
composer lint         # phpstan + rector dry-run + check-cs
composer lint.fix     # auto-fix rector + coding standard
```

Please make sure `composer lint` and `composer test` pass before sending a pull request.

[`--blink` mode](https://github.com/ecsphp/ecs-src/blob/HEAD/docs/blink.md) runs the bundled blink binary, built from [`rust/`](https://github.com/ecsphp/ecs-src/blob/HEAD/rust), instead of the PHP engine - out of the box, no Rust toolchain needed:
