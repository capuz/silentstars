---
repo: "AppoloDev/bolt-seo"
name: "bolt-seo"
description: "Bolt - SEO extension"
readmeQualityOk: true
url: "https://github.com/AppoloDev/bolt-seo"
homepage: "https://appolo.fr"
language: "PHP"
languages: ["PHP"]
languagePcts: [81]
topics: ["bolt", "extension"]
stars: 12
forks: 13
openIssues: 1
closedIssues: 15
watchers: 2
contributors: 9
recentReleases: 0
createdAt: "2020-11-18T07:37:39Z"
lastCommitAt: "2026-12-16T14:43:49Z"
lastReleaseAt: "2023-03-06T12:54:24Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 90
undervaluedScore: 86
maintainers: ["Vondry", "Fredxd"]
openGraphImageUrl: "https://opengraph.githubassets.com/c45cc9e5d1054438a1cc17996960c6faba6a6546d701c308748e3e092286efeb/AppoloDev/bolt-seo"
---

Bolt SEO extension
==================

The Bolt SEO extension is an extension to help you improve the search engine
indexing of your Bolt website in a number of ways. It does this by:

  - Allowing you to specify the SEO title, meta description and (optionally)
    meta keywords for your records, with a Google snippet preview in the editor.
  - Generating the `<title>`, and the meta, Open Graph and Twitter tags for
    your pages.
  - Setting the `<meta name="robots">` tag and `og:type` per record.
  - Overriding the URL used in `og:url` and `twitter:url`, if you really want to.
  - Setting defaults per route or content type listing, optionally per locale.

## Compatibility

This extension supports different Bolt CMS versions depending on the major release:

- **Bolt CMS 6** → Bolt SEO extension **v2.x**
- **Bolt CMS 5** → Bolt SEO extension **v1.x**

This README documents usage for **Bolt CMS 6**.

Installation
-----

```bash
composer require appolodev/bolt-seo
```

Updating
-----

```bash
composer update appolodev/bolt-seo -W
```
