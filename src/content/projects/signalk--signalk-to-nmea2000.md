---
repo: "SignalK/signalk-to-nmea2000"
name: "signalk-to-nmea2000"
description: "Plugin to convert Signal K to NMEA2000"
readmeQualityOk: true
url: "https://github.com/SignalK/signalk-to-nmea2000"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 28
forks: 43
openIssues: 7
closedIssues: 65
watchers: 7
contributors: 30
recentReleases: 0
createdAt: "2016-12-31T18:46:38Z"
lastCommitAt: "2026-12-22T20:20:10Z"
lastReleaseAt: "2021-01-16T07:45:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 96
undervaluedScore: 68
maintainers: ["keesverruijt", "night199uk", "dirkwa"]
openGraphImageUrl: "https://opengraph.githubassets.com/c1f45df005b9ebc73f085fecc9947a1daa862994523ebe9241d206f83e74665c/SignalK/signalk-to-nmea2000"
---

# signalk-to-nmea2000

Plugin to convert Signal K to NMEA2000

Requires that toChildProcess be set to nmea2000out for the actisense execute provider:

```
     {
      "id": "actisense",
      "pipeElements": [{
        "type": "providers/execute",
        "options": {
          "command": "actisense-serial /dev/ttyUSB0",
          "toChildProcess": "nmea2000out"
        }
      }
```

or you can configure your N2K connection to use canboatjs in the server admin user interface:

Note that if you're using an NGT-1 to transmit AIS, then you need to use their Windows [NMEA Reader](https://www.actisense.com/wp-content/uploads/2017/07/Actisense-NMEA-Reader-v1.517-Setup.exe_.zip) software to add the pgns (129794, 129038, 129041, 129793) in the transmitted list.
