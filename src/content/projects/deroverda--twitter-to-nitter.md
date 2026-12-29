---
repo: "deroverda/twitter-to-nitter"
name: "twitter-to-nitter"
description: "Firefox extension that redirects x.com/twitter.com to a working Nitter instance, chosen from live health data and instances that have worked for you before, with automatic fallback if it's rate-limited, broken, or errors out."
readmeQualityOk: true
url: "https://github.com/deroverda/twitter-to-nitter"
homepage: "https://addons.mozilla.org/firefox/addon/twitter-x-to-nitter/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
topics: ["firefox-extension", "nitter", "privacy", "redirect", "twitter", "webextension"]
stars: 15
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-21T17:33:08Z"
lastCommitAt: "2026-12-29T15:43:53Z"
lastReleaseAt: "2026-09-16T17:59:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 50
maintainers: ["deroverda", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1342067820/6bd917aa-91d5-4ce0-9561-71afa1665869"
---

# Twitter/X to Nitter

A tiny Firefox extension (desktop and Android) that opens `x.com` and `twitter.com` links on [Nitter](https://github.com/zedeus/nitter), an open-source front end for reading X posts without an account. Nitter runs on many independent public sites, called instances. The extension picks one that works and switches to another if it fails.

The X request is **intercepted before it leaves your browser**. X never receives the navigation or gets to load first.

## Install

Install from [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/twitter-x-to-nitter/). Updates are delivered automatically. Requires Firefox 142 or newer, on desktop or Android.

> **Note**
>
> Since X Corp.'s cease-and-desist letters in August 2026, fewer public Nitter instances are running and they are less stable than before. To cope with this, the extension follows a [live instance health service](https://status.d420.de/) and falls back automatically; if every instance fails, it shows a failure page rather than sending you to X. See [Background](#background) for the full story.

## What it does

When you open an X/Twitter link:
