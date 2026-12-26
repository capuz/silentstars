---
repo: "sj14/astral"
name: "astral"
description: "☀️ Go calculations for the position of the sun and moon."
readmeQualityOk: true
url: "https://github.com/sj14/astral"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["sunrise", "sunset", "dawn", "dusk", "moon", "moon-phase", "blue-hour", "golden-hour", "noon", "midnight"]
stars: 36
forks: 4
openIssues: 2
closedIssues: 4
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2021-04-11T13:50:56Z"
lastCommitAt: "2026-12-26T20:50:38Z"
lastReleaseAt: "2026-08-04T16:06:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 76
undervaluedScore: 39
maintainers: ["sj14", "c0bra05", "binggao1230"]
openGraphImageUrl: "https://opengraph.githubassets.com/498a34498cd58dd76714624605b395a88b290fdf657b7167c6aefcad2966dc02/sj14/astral"
discussionCount: 2
---

# Astral

Calculations for the position of the sun and moon.

This is a Go port of the Python [astral](https://github.com/sffjunkie/astral) package.

## Library

Use the observer's time zone to get events for the local calendar date:

```go
package main

import (
    "fmt"
    "log"
    "time"

    "github.com/sj14/astral/pkg/astral"
)

func main() {
    berlin := astral.Observer{Latitude: 52.52, Longitude: 13.405, Elevation: 34}
    loc, err := time.LoadLocation("Europe/Berlin")
    if err != nil {
        log.Fatal(err)
    }
    sunrise, err := astral.Sunrise(berlin, time.Now().In(loc))
    if err != nil {
        log.Fatal(err)
    }
    fmt.Println(sunrise)
}
```

The `astral` package provides the means to calculate the following times of the sun:

* dawn
* sunrise
* noon
* midnight
* sunset
* dusk
* daylight
* civil night
* twilight
* blue hour
* golden hour

To calculate multiple angles at the same instant, reuse the returned `Position`:

```go
at := time.Now()
sun := astral.SunPosition(berlin, at, astral.Apparent)
moon := astral.MoonPosition(berlin, at)
fmt.Println(sun.Azimuth, sun.Elevation, sun.Zenith())
fmt.Println(moon.Azimuth, moon.Elevation, moon.Zenith())
```
