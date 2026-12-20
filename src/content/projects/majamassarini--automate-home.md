---
repo: "majamassarini/automate-home"
name: "automate-home"
description: "Yet another python home automation (iot) project. Because a smart light is more than just on or off."
readmeQualityOk: true
url: "https://github.com/majamassarini/automate-home"
homepage: "https://majamassarini.github.io/automate-home/"
language: "Python"
languages: ["Python", "Gherkin"]
languagePcts: [64, 36]
topics: ["home-automation", "automation", "python3", "bdd", "home", "automate-home", "python", "iot", "internet-of-things", "asyncio"]
stars: 70
forks: 2
openIssues: 1
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2021-11-11T11:36:32Z"
lastCommitAt: "2026-12-20T09:41:13Z"
lastReleaseAt: "2022-02-20T21:26:06Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 87
undervaluedScore: 46
maintainers: ["majamassarini"]
openGraphImageUrl: "https://opengraph.githubassets.com/0ccbcb90370e62aa830a44be23971617299e469289612dd58b32535d993c855c/majamassarini/automate-home"
discussionCount: 1
---

# Automate home

Yet another home automation (iot) project because a **smart light is more than just on or off**.

## Overview

Home automation projects generally aim at one (or both) of two goals:

1. let a user interact with their home devices through many interfaces, locally or remotely;
2. let devices interact with each other and let the system change their state on its own.

Most home automation projects nail the first goal. This project focuses on the second one: **automation**.

The key difference is in how an *Appliance* — a light, a curtain, a sound player, anything with a state — is modelled.

Other projects model a device as a deterministic state machine: a light with on/off physical states has just two model states, on and off.

This project models it as a [non-deterministic state machine](https://en.wikipedia.org/wiki/Nondeterministic_finite_automaton): the same on/off light can have **more model states than physical states** — for example an *alarmed* state in which it blinks, layered on top of its physical on/off.
