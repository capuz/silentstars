---
repo: "descope/passport-descope"
name: "passport-descope"
description: "Passport.js strategy for Descope"
readmeQualityOk: true
url: "https://github.com/descope/passport-descope"
homepage: "https://docs.descope.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["descope", "passportjs", "sdk"]
stars: 45
forks: 3
openIssues: 2
closedIssues: 5
watchers: 8
contributors: 17
recentReleases: 5
createdAt: "2023-04-06T21:40:43Z"
lastCommitAt: "2026-12-22T12:54:57Z"
lastReleaseAt: "2026-12-06T20:01:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 59
maintainers: ["descope[bot]", "eliran-descope", "descope-release-bot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ff23558e0cfe5ecb2cd73a6f576eeb9d05268b677a026a92557a67ec21c12f2a/descope/passport-descope"
---

# <a title="Descope passport strategy" href="https://passportjs.org/"><img width="64" alt="WordPress blue logo" src="https://images.ctfassets.net/vwq10xzbe6iz/tnwT7PN9aBmT7vgkTtGhV/940f001eb249a42904cd40e64d13c7e9/passportJS-300x300.png"></a> Strategy by Descope

## Overview
This strategy is designed to help manage authentication and sessions in your express-based applications. This strategy authenticates users by validating the session token in either Authorization Bearer or cookie, and provides additional user management features.

## Getting started

### Requirements

- [Node 20.19.0+ or 22.12.0+](https://nodejs.org/en)

### Installation

The Descope Passport strategy can be installed with npm. 

```
npm i passport-descope
```

## Using the Strategy

In order to utilize the authentication functions, you will need to initialize a `DescopeStrategy` object. You will need to define a retrieve your Descope Project ID and define a verify callback function to be able to authenticate using the `DescopeStrategy` object,
