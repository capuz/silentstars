---
repo: "GTNewHorizons/Hodgepodge"
name: "Hodgepodge"
description: "A Hodgepodge of Patches"
readmeQualityOk: true
url: "https://github.com/GTNewHorizons/Hodgepodge"
language: "Java"
languages: ["Java"]
languagePcts: [100]
stars: 63
forks: 126
openIssues: 73
closedIssues: 110
watchers: 12
contributors: 164
recentReleases: 0
createdAt: "2020-02-19T17:59:59Z"
lastCommitAt: "2026-12-08T13:42:31Z"
lastReleaseAt: "2022-01-16T17:50:16Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 90
undervaluedScore: 55
maintainers: ["Algent", "Alexdoru", "Ranzuu"]
openGraphImageUrl: "https://opengraph.githubassets.com/781e938727920d70ff30c2a2751f68c8bc01889f32aa4be273cf656ef126cbeb/GTNewHorizons/Hodgepodge"
---

# A Hodgepodge of Patches

🌐 **Languages:** [English](https://github.com/GTNewHorizons/Hodgepodge/blob/HEAD/README.md) | [Čeština](https://github.com/GTNewHorizons/Hodgepodge/blob/HEAD/README_cz.md)

Requires UniMixins 0.1.14+ (https://github.com/LegacyModdingMC/UniMixins/) to work.  
Requires GTNHLib 0.2.2+ (https://github.com/GTNewHorizons/GTNHLib) to work.

## Running

If running in dev add the following Program arguments: 
```
--tweakClass org.spongepowered.asm.launch.MixinTweaker --mixin mixins.hodgepodge.json
```

## License

Hodgepodge is LGPL-3.

## Tweak Features

### Chat
- The bed "cannot sleep" messages display above the hotbar instead of in chat.
- On MacOS, the Command key is used for copy/cut/paste shortcuts in all text fields.
- When chat is not open, the shading behind chat messages is removed.
- Repeated identical consecutive chat messages are condensed into a single line and repetition count.
- Chat history buffer is increased. (default 8191, vanilla 100)
- Chat messages can be a maximum of 256 characters instead of 100.
- Sent messages and commands are persisted for each world sessions.
