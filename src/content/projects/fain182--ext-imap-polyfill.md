---
repo: "fain182/ext-imap-polyfill"
name: "ext-imap-polyfill"
description: "Drop-in polyfill for the imap_* functions removed from PHP core in 8.4"
readmeQualityOk: true
url: "https://github.com/fain182/ext-imap-polyfill"
language: "PHP"
languages: ["PHP"]
languagePcts: [99]
topics: ["imap", "php", "php8", "polyfill", "ext-imap"]
stars: 7
forks: 0
openIssues: 8
closedIssues: 13
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2026-07-06T16:12:08Z"
lastCommitAt: "2026-12-26T20:39:02Z"
lastReleaseAt: "2026-11-17T11:10:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 54
maintainers: ["fain182"]
openGraphImageUrl: "https://opengraph.githubassets.com/82fdd3a1f7c05297c44ab7e4563cbf2d3000965721ca748aef74e55965448dff/fain182/ext-imap-polyfill"
---

# ext-imap-polyfill

**A drop-in polyfill for the `imap_*` functions removed from PHP core in 8.4.** Install it and your existing code keeps working — same function names, same arguments, same objects coming back.

PHP 8.4 moved `ext-imap` onto PECL ([RFC](https://wiki.php.net/rfc/unbundle_imap_pspell_oci8)), where it still needs c-client — last released in 2011 and disappearing from distributions. This package defines the same functions in pure PHP instead.

## Install

```bash
composer require fain182/ext-imap-polyfill
```

That's the whole migration: no call sites to touch, nothing else to do.

If `ext-imap` is present — you're still on PHP 8.3, or someone installed the PECL build — the polyfill is a no-op and the real extension keeps handling every call. It's safe to add *before* you upgrade, not just after. It also declares `provide: ext-imap`, so dependencies that require the extension install cleanly alongside it.
