---
repo: "haxtheweb/HAXiam"
name: "HAXiam"
description: "HAXiam: multi-user, multisite HAXcms hosting with single sign-on"
readmeQualityOk: true
url: "https://github.com/haxtheweb/HAXiam"
homepage: "https://haxtheweb.org/documentation/developers/platforms/haxiam"
language: "PHP"
languages: ["PHP", "Shell"]
languagePcts: [58, 42]
topics: ["haxcms", "cms", "hax", "multisite", "haxtheweb", "php", "sso"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2019-02-16T01:24:39Z"
lastCommitAt: "2026-12-22T20:12:59Z"
lastReleaseAt: "2020-03-06T21:34:30Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 86
undervaluedScore: 81
maintainers: ["btopro", "claude", "warp-agent"]
openGraphImageUrl: "https://opengraph.githubassets.com/22c6d807c04bb8e75a3c21cc5989d4015f89e01497f79f17d927c726be671374/haxtheweb/HAXiam"
---

# I AM..
The two most powerful words to follow that which represents you. Your image in the world. Your voice. Your ability to set your own agenda. Not who others say you are. Not who WE are, but who I am. We empower individuals to have their own voice, their own platform, be whoever they need to say they are in the world.

## Code
This is a packaging wrapper for HAXcms to to allow anyone to spawn their own microsite management platform. The intention is that HAXcms microsites can be published to the publishing directory. This directory can define multiple forms of publishing endpoint, all of which are static HAXcms microsites.

This is *not* container based and is instead closer to a WordPress / Drupal concept known as "multi-site" where all of the code is pegged to one code base.

### Advantages
- Easy to maintain, upgrade 1 package in 1 location, everything is upgraded to match
- Upgrade all sites at the same time
- Everything under one directory tree
- Single sign on documented for Azure AD / OpenIDConnect
