---
repo: "huantt/weather-forecast"
name: "weather-forecast"
description: "This project uses GitLab Actions to collect the weather then update to README.md"
readmeQualityOk: true
url: "https://github.com/huantt/weather-forecast"
language: "Go"
languages: ["Go"]
languagePcts: [98]
stars: 23
forks: 5
openIssues: 3
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-09-08T14:54:41Z"
lastCommitAt: "2026-11-30T15:16:51Z"
lastReleaseAt: "2023-10-26T13:01:49Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 52
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/19fff68731534179e937bbeb1cb4cfa0bcfd16b88fe3011bf5a9d8f73f81368f/huantt/weather-forecast"
---

## Today's Weather

`Hanoi, Vietnam - 30/11/2026`

Cloudy

## Weather For Next 3 days

*Updated at: 2026-11-30T15:16:51Z*

## GitHub Actions: Embed up-to-date Weather in your README
    View

You can easily embed tables in your README.md using GitHub Actions by following these simple steps:

**Step 1:** In your repository, create a file named `README.md.template`.

**Step 2:** Write anything you want within the `README.md.template` file.

**Step 3:** Embed one of the following entities within your `README.md.template`:

- **Today's Weather Table:**
```shell
{{ template "hourly-table" $.TodayWeather.HourlyWeathers }}
```

- **Daily Weather Table:**
```shell
{{ template "daily-table" .Weathers }}
```

- **Updated at:**
```shell
{{ formatTime .UpdatedAt }}
```

If you are familiar with Go templates, you have access to the `root` variable, which includes the following fields:

- `Weathers`: An array of daily Weather. You can view the Weather struct definition in [model/weather.go](https://github.com/huantt/weather-forecast/blob/HEAD/model/weather.go).
- `UpdatedAt`: This field contains the timestamp in the format of `time.Date`.
