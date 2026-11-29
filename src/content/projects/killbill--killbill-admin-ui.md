---
repo: "killbill/killbill-admin-ui"
name: "killbill-admin-ui"
description: "Kill Bill Administrative UI engine"
readmeQualityOk: true
url: "https://github.com/killbill/killbill-admin-ui"
homepage: "https://killbill.io"
language: "HTML"
languages: ["HTML", "Ruby", "CSS"]
languagePcts: [43, 35, 20]
topics: ["killbill", "subscriptions", "billing", "payments"]
stars: 70
forks: 76
openIssues: 7
closedIssues: 362
watchers: 3
contributors: 21
recentReleases: 0
createdAt: "2012-10-21T21:22:34Z"
lastCommitAt: "2026-11-29T12:24:41Z"
status: "thriving"
tags: ["legacy_hero", "funded", "fork_magnet"]
healthScore: 96
undervaluedScore: 54
maintainers: ["tungleduyxyz", "killbillio", "reshmabidikar"]
openGraphImageUrl: "https://opengraph.githubassets.com/c2fce61a72d26c63465a45857434f630ce01b1d6aa11b8297eda8fad34b5d80e/killbill/killbill-admin-ui"
fundingLinks: ["GITHUB:https://github.com/killbill"]
---

Getting started
===============

Kaui core mountable engine. For Kaui the UI, see [killbill-admin-ui-standalone](https://github.com/killbill/killbill-admin-ui-standalone).

Kill Bill compatibility
-----------------------

| Kaui version | Kill Bill version |
| -----------: |------------------:|
| 0.14.y       |            0.16.z |
| 0.15.y       |  0.18.z (Rails 4) |
| 0.16.y       |  0.18.z (Rails 5) |
| 1.x.y        |  0.20.z (Rails 5) |
| 2.1.y        |  0.22.z (Rails 5) |
| 2.2.y        |  0.24.z (Rails 6) |
| 3.x.y        |  0.24.z (Rails 7) |

Dependencies
------------

Ruby 3.1.0+ or JRuby 10.0.6.0+ required.

Running Kaui locally
---------------------

Note: use Ruby, not JRuby, for running the app locally.

You can run Kaui locally by using the test/dummy app provided:

```
export RAILS_ENV=development DB_HOST=127.0.0.1 DB_USER=root DB_PASSWORD=root DB_PORT=3306
bundle install
bundle exec rails db:migrate
bundle exec rails s
```

The Kill Bill URL can be configured through the `KILLBILL_URL` environment variable, e.g.

```
KILLBILL_URL='http://killbill.acme:8080'
```

Mounting Kaui into your own Rails app
-------------------------------------
