---
repo: "flyitalyadsb/flarm-ogn-to-sbs"
name: "flarm-ogn-to-sbs"
description: "A powerful small and light utility that captures data from the Flarm OGN (Open Glider Network) and transforms it into a Basestation SBS stream"
readmeQualityOk: true
url: "https://github.com/flyitalyadsb/flarm-ogn-to-sbs"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["dump1090", "dump1090-fa", "flarm", "ogn", "readsb", "sbs"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2022-09-02T20:08:14Z"
lastCommitAt: "2026-11-30T19:32:36Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 44
maintainers: ["riccardosabatti"]
openGraphImageUrl: "https://opengraph.githubassets.com/bda4a456a4a069a0ba0d3a30b0063a4d15b6ba695cf5959bd3f7635fe8dffff3/flyitalyadsb/flarm-ogn-to-sbs"
---

# ✈️ Flarm-ogn-to-SBS

A powerful small and light utility that captures data from the **Flarm OGN (Open Glider Network)** and transforms it
into a Basestation
**SBS** stream, subsequently forwarding it to ADS-B servers such as readsb, dump1090-fa, or Virtual Radar Server.

> 📡 Running a server? Boost its data with this additional feed!

## 🌟 Features

- 🔄 Converts Flarm OGN data to the SBS format.
- 🔗 Forwards the data to prevalent ADS-B servers.
- 🔍 Option to process only gliders, paragliders, etc., broadcasting a genuine ICAO code and filter data by location coordinates

## 🛠️ Installation

   Clone the repository:
   ```
   git clone https://github.com/flyitalyadsb/flarm-ogn-to-sbs.git
   cd flarm-ogn-to-sbs
   ```

## ⚙️ Configuration and Execution with Docker Compose

1. Navigate to your repository's directory.

2. Use Docker Compose to run the service:
   ```
   docker-compose up -d
   ```

3. If you need to make configuration changes, modify the `docker-compose.yml` file and restart the service:

   ```
   docker-compose down && docker-compose up -d
   ```
