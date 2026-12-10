---
repo: "Cacti/plugin_webseer"
name: "plugin_webseer"
description: "Cacti Web Services Monitoring Plugin"
readmeQualityOk: true
url: "https://github.com/Cacti/plugin_webseer"
language: "PHP"
languages: ["PHP"]
languagePcts: [99]
topics: ["cacti-plugin", "cacti", "webseer-plugin"]
stars: 9
forks: 10
openIssues: 4
closedIssues: 53
watchers: 10
contributors: 26
recentReleases: 1
createdAt: "2016-12-18T16:40:53Z"
lastCommitAt: "2026-12-10T18:42:25Z"
lastReleaseAt: "2026-12-10T18:43:54Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "community_watch", "fork_magnet"]
healthScore: 97
undervaluedScore: 80
maintainers: ["weblate", "TheWitness", "somethingwithproof"]
openGraphImageUrl: "https://opengraph.githubassets.com/6ae5ea6c8b226156821604b5f077d0142b6ed36b3921910d3d5a285c0c512460/Cacti/plugin_webseer"
---

# webseer

This is Cacti's Web Services monitoring plugin. This plugin allows you to add
Web Site service monitoring to Cacti. You simply add service checks, the desired
service check URL, and the expected response from it's interface, as well as any
escallation required if a service check fails. The plugin records statistics
about the connection to the website, it's response, and can alert when the
status changes.

This plugin, like many others, integrates with Cacti's Maintenance or 'maint'
plugin so you can setup maintenance schedules so that known times when a service
is going to be down can be configured so that escallation does not needlessly
take place during maintenance periods.

## Deprecation notice

webseer is being replaced by
[plugin_servcheck](https://github.com/Cacti/plugin_servcheck). Please plan
your migration from webseer to servcheck.

## Versions and compatibility

This README describes the `develop` source branch.
