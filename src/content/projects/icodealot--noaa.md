---
repo: "icodealot/noaa"
name: "noaa"
description: "Go package for parts of the weather.gov API"
readmeQualityOk: true
url: "https://github.com/icodealot/noaa"
language: "Go"
languages: ["Go"]
languagePcts: [99]
stars: 20
forks: 8
openIssues: 0
closedIssues: 2
watchers: 4
contributors: 7
recentReleases: 0
createdAt: "2017-12-17T16:53:44Z"
lastCommitAt: "2026-12-29T14:34:34Z"
lastReleaseAt: "2024-11-12T02:13:34Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 39
maintainers: ["erh"]
openGraphImageUrl: "https://opengraph.githubassets.com/62dc43aca257466997342674c9885cc68c185234c4af8c63d733c7f3aeb8049e/icodealot/noaa"
---

# noaa [](https://godoc.org/github.com/icodealot/noaa)

Go package for parts of the weather.gov API. The data provided by weather.gov
is in the public domain and covers the continental United States. The service
is maintained by the National Weather Service under the umbrella of the
National Oceanic and Atmospheric Administration (NOAA).

Data on various weather.gov API endpoints is measured at different intervals.
If a data point is measured hourly then you should take this into account when
polling for updates.

## API

`noaa` is a Go client for the weather.gov API and supports the following endpoints:

```go
noaa.Points(lat string, lon string) (points *PointsResponse, err error) {
```

```go
noaa.Office(id string) (office *OfficeResponse, err error) {
```

```go
noaa.Stations(lat string, lon string) (stations *StationsResponse, err error) {
```

```go
noaa.Forecast(lat string, lon string) (forecast *ForecastResponse, err error) {
```

```go
noaa.GridpointForecast(lat string, lon string) (forecast *GridpointForecastResponse, err error) {
```

```go
noaa.HourlyForecast(lat string, long string) (forecast *HourlyForecastResponse, err error) {
```
