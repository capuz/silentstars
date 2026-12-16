---
repo: "barakplasma/israel-weather-rs"
name: "israel-weather-rs"
description: "gets weather forecast xml from ims.gov.il and parses it into rust structs / json"
readmeQualityOk: true
url: "https://github.com/barakplasma/israel-weather-rs"
language: "C"
languages: ["C"]
languagePcts: [71]
topics: ["cli", "rust", "weather", "xml", "serde", "serde-xml-rs", "android", "automate", "termux", "android-app"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2022-12-26T13:11:23Z"
lastCommitAt: "2026-12-16T09:10:01Z"
lastReleaseAt: "2023-06-26T16:40:15Z"
status: "thriving"
tags: []
healthScore: 96
undervaluedScore: 73
maintainers: ["barakplasma", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1d9abf4e21d7249e882d61adaf89cbc3ed3fa6f0969adba1975d2624216d2f92/barakplasma/israel-weather-rs"
---

# israel-weather-rs

Fetches weather forecast xml from the Israel Meteorology Service ims.gov.il and parses it into rust structs, which are then printed to stdout as json.

I scheduled the cross-compiled rust binary to run on my android phone with https://llamalab.com/automate/ and Termux. Termux parses the JSON output to alert me when it's likely to rain in the next 6 hours. Whats nice is that the week forecast is cached so that even if i lose network access,i still know if it will rain near me.

Could also be setup to alert you or run on linux/mac/windows/raspberry pi with another notification wrapper like https://github.com/nikoksr/notify or https://github.com/caronc/apprise
