---
repo: "luckyframework/lucky_router"
name: "lucky_router"
description: "The router for the Lucky framework, can be used outside Lucky"
readmeQualityOk: true
url: "https://github.com/luckyframework/lucky_router"
language: "Crystal"
languages: ["Crystal"]
languagePcts: [97]
stars: 25
forks: 10
openIssues: 1
closedIssues: 19
watchers: 5
contributors: 15
recentReleases: 1
createdAt: "2017-09-14T14:51:13Z"
lastCommitAt: "2026-11-30T15:18:23Z"
lastReleaseAt: "2026-10-07T22:19:33Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 82
undervaluedScore: 42
maintainers: ["stakach", "jwoertink"]
openGraphImageUrl: "https://opengraph.githubassets.com/5b75c454aba600c1539d0094e808cac67b0a7f9769f04f44b7816e5a9ae52c01/luckyframework/lucky_router"
---

# LuckyRouter

A library for routing HTTP request with Crystal

## Installation

Add this to your application's `shard.yml`:

```yaml
dependencies:
  lucky_router:
    github: luckyframework/lucky_router
```

## Usage

```crystal
require "lucky_router"

router = LuckyRouter::Matcher(Symbol).new

router.add("get", "/users", :index)
router.add("delete", "/users/:id", :delete)

router.match("get", "/users").payload # :index
router.match("get", "/users").params # {} of String => String
router.match("delete", "/users/1").payload # :delete
router.match("delete", "/users/1").params # {"id" => "1"}
router.match("get", "/missing_route").payload # nil
```

## Matching without parameters

When only the payload is needed, `match_payload` skips the parameter hash and
capture strings:

```crystal
router.match_payload("delete", "/users/1") # :delete
router.match_payload("get", "/missing")  # nil
```

The live matcher's `match` and `match!` return a separate mutable parameter hash
for every successful request. Matching methods are case-sensitive. Registering
a GET route also registers the lowercase `head` alias.
