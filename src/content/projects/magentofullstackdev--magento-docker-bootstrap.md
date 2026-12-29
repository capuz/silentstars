---
repo: "magentofullstackdev/magento-docker-bootstrap"
name: "magento-docker-bootstrap"
description: "Configurable Docker dev environment for Magento 2 / MageOS - five-minute setup, sane defaults, batteries-included"
readmeQualityOk: true
url: "https://github.com/magentofullstackdev/magento-docker-bootstrap"
homepage: "https://magentofullstack.dev"
language: "Shell"
languages: ["Shell"]
languagePcts: [75]
topics: ["adobe-commerce", "dev-environment", "docker", "docker-compose", "mage-os", "magento", "magento2", "magento2-docker", "magento2-docker-environment", "mageos"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 6
createdAt: "2026-05-17T13:08:29Z"
lastCommitAt: "2026-12-29T10:25:28Z"
lastReleaseAt: "2026-12-28T19:32:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 68
undervaluedScore: 37
maintainers: ["magentofullstackdev"]
openGraphImageUrl: "https://opengraph.githubassets.com/88865da9223234b8b61334c10bffd8ff241249ef2d5c2fc93d07d389c1b648bb/magentofullstackdev/magento-docker-bootstrap"
---

## Why this exists

I've been running Magento 2 stores for years and, over time, my local Docker setup grew into something I genuinely enjoy using every day. xdebug just works. `n98-magerun2`, `flushfront`, `dbimport`, `magento` aliases — all there from the moment a container boots. Bash history persists. Clearing Redis is one command. Switching projects doesn't mean fighting subnet conflicts. None of it is magic — it's just an accumulation of small choices that add up to "I never have to think about my dev environment, I just work."

A few colleagues started borrowing my Docker setup and kept telling me it was noticeably faster and easier than the alternatives they'd tried. At some point it felt selfish to keep it private, so here it is — cleaned up, made configurable, and tested across macOS and Linux.

If you want a Magento dev stack you can spin up in five minutes, that gets out of your way for the rest of the day, this is for you. Take it, use it, fork it, send PRs.
