---
repo: "OpenMeet-Team/snowglobe"
name: "snowglobe"
description: "Self-contained atproto networks for testing and demos, with their own PDS, PLC directory and Jetstream, and nothing in them reaches Bluesky's network."
readmeQualityOk: true
url: "https://github.com/OpenMeet-Team/snowglobe"
homepage: "https://snowglobe.at"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [53, 41]
topics: ["atprotocol", "docker-compose", "pds", "bluesky", "development", "did-plc", "jetstream", "testing"]
stars: 30
forks: 3
openIssues: 3
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 6
createdAt: "2026-02-12T13:32:22Z"
lastCommitAt: "2026-12-27T12:46:45Z"
lastReleaseAt: "2026-12-14T20:08:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 83
undervaluedScore: 53
maintainers: ["tompscanlan"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1156286650/d037b8e9-66ff-4f32-b57e-96db8911f93f"
---

# <img src="https://raw.githubusercontent.com/OpenMeet-Team/snowglobe/HEAD/assets/snowglobe.svg" width="40" alt=""> Snowglobe

Your own isolated [AT Protocol](https://atproto.com) network, for testing, research, and demos. A snowglobe has its own
PDS, PLC directory, relay and Jetstream, and nothing in it reaches Bluesky's network. It uses
https and the real network's sign-in (OAuth), so an app built for the real network runs against it
with no test-only code.

**Why?** Some things worth trying on atproto can hurt real users if they go wrong: a change to a lexicon,
a new OAuth flow, an app that writes records in a new way. A snowglobe is a network of your own, where a
mistake touches nobody. We use it to build against the spaces alpha PDS, a group host and atmo.rsvp.

**How?** Run one on your machine from this repo. [snowglobe.at](https://snowglobe.at) says more about
the project.

## What runs in a snowglobe

One file, `snowglobe.yml`, says what a snowglobe runs. [`snowglobe.default.yml`](https://github.com/OpenMeet-Team/snowglobe/blob/HEAD/snowglobe.default.yml)
is the one to start from. It gives you:
