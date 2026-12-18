---
repo: "b13/host_variants"
name: "host_variants"
description: "TYPO3 extension to extend the base variants condition in the site configuration with the current host."
readmeQualityOk: true
url: "https://github.com/b13/host_variants"
homepage: "https://b13.com/typo3-extensions?utm_source=github&utm_medium=referral&utm_campaign=host-variants"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["typo3-extension"]
stars: 35
forks: 5
openIssues: 1
closedIssues: 2
watchers: 9
contributors: 8
recentReleases: 0
createdAt: "2020-06-25T13:09:53Z"
lastCommitAt: "2026-12-18T15:06:41Z"
lastReleaseAt: "2026-05-26T13:47:32Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 92
undervaluedScore: 34
maintainers: ["davidsteeb"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/274919287/c2ad5e00-bada-11ea-9b9d-612c6c95c627"
---

# EXT: host_variants

This extension allows to configure a base variant in TYPO3s Site Configuration depending
on the current Host.

## When is it useful?

This extension can be useful when dealing with multiple sites in one TYPO3 instance
with different domains:

Let's say you have a primary domain `primary-domain.tld` with a site configuration.
Backend editors log in to this primary domain.

You have a site config with an own page tree for a second domain `another-domain.tld`.
Editors create content for the second domain on a hidden page. When previewing that
page from within the backend, `another-domain.tld/some-page-slug` will be shown. Since
editors are logged in to the primary domain, the backend user cookie will not be sent by
the browser for the secondary domain, the frontend does not see a logged in backend
user and will show a 404.

The extension now allows configuring a site base variant for the secondary domain that
kicks in when backend preview is called from the main domain, and calls the frontend
of the secondary site as a sub path of the main domain instead.

## Requirements

* TYPO3 v11 LTS, v12 LTS, v13 LTS or v14
