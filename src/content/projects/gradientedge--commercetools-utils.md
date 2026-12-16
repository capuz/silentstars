---
repo: "gradientedge/commercetools-utils"
name: "commercetools-utils"
description: "An easy to use toolkit for working with the commercetools HTTP Authorization API."
readmeQualityOk: true
url: "https://github.com/gradientedge/commercetools-utils"
homepage: "https://gradientedge.github.io/commercetools-utils/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 7
closedIssues: 10
watchers: 10
contributors: 14
recentReleases: 0
createdAt: "2021-02-05T17:37:05Z"
lastCommitAt: "2026-12-16T16:24:16Z"
lastReleaseAt: "2021-03-11T17:59:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "community_watch"]
healthScore: 78
undervaluedScore: 54
maintainers: ["jimmythomson", "teofanis", "maxieduncan"]
openGraphImageUrl: "https://opengraph.githubassets.com/d47a108d2e8b423654eba4ab41f396b1ed595e3243f244246fc37d5096564c47/gradientedge/commercetools-utils"
---

# Gradient Edge commercetools utils

An easy-to-use toolkit for working with the commercetools HTTP API:
https://docs.commercetools.com/api/

**Please note:** this API is being built out bit by bit. If you're looking to use a method
that doesn't appear to exist, please either raise an issue or feel free to make the change
yourself and raise a PR 👍

See full documentation here: [API documentation](https://gradientedge.github.io/commercetools-utils/).

## How does this compare to the official commercetools SDK?

We think it's easier to use and less verbose. On the flip side, the 
[official commercetools SDK](https://github.com/commercetools/commercetools-sdk-typescript) is
more flexible and certainly more complete and up to date.

## Installation

Simply install the `@gradientedge/commercetools-utils` package using your package manager, e.g.:

```shell
npm install --save @gradientedge/commercetools-utils
```

## Code examples

For clarity, we use the term **grant** to describe the object that holds the access token,
refresh token, scope and expiry details.
