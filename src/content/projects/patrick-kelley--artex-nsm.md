---
repo: "Patrick-Kelley/ARTEX-NSM"
name: "ARTEX-NSM"
description: "Standalone Suricata and Zeek detections for HTTP client behavior, request artifacts, and TLS infrastructure sightings, with synthetic PCAP replay tests."
readmeQualityOk: true
url: "https://github.com/Patrick-Kelley/ARTEX-NSM"
homepage: "https://github.com/Patrick-Kelley/ARTEX-NSM#readme"
language: "PowerShell"
languages: ["PowerShell"]
languagePcts: [48]
topics: ["detection-engineering", "network-security-monitoring", "pcap", "suricata", "threat-hunting", "zeek"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 5
createdAt: "2026-11-22T00:26:29Z"
lastCommitAt: "2026-12-10T15:52:16Z"
lastReleaseAt: "2026-12-09T20:56:43Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 78
undervaluedScore: 35
maintainers: ["Patrick-Kelley", "Copilot"]
openGraphImageUrl: "https://opengraph.githubassets.com/dba37b381854f40d0789bdb4eca7f214db08669d8cf859cbdfeed8d0fc4a5f9f/Patrick-Kelley/ARTEX-NSM"
---

# ARTEX-NSM

ARTEX-NSM is a standalone set of network detections for Zeek and Suricata. It observes DNS lookups, subsequent TCP connections, TLS server names, and HTTP client behavior associated with reported campaigns. A match describes what the sensor saw; it does not establish which tool or operator sent the traffic.

**Coverage baseline:** With the optional low-confidence IP rules enabled, all 65 pinned upstream ARTEX Suricata signatures fired on the comparison capture with corresponding local findings. The default profile deliberately omits low-confidence IP alerts; Zeek retains all 167 upstream indicator/type pairs. See the [coverage matrix](https://github.com/Patrick-Kelley/ARTEX-NSM/blob/HEAD/COVERAGE.md) for mapping and limits.

## Deploy

The [November 25 Microsoft report mapping](https://github.com/Patrick-Kelley/ARTEX-NSM/blob/HEAD/COVERAGE.md#microsoft-threat-intelligence-november-25-2026) adds versioned default-client sightings, a source-minute path/error burst hunt, and server-scoped webhook DNS, HTTP and TLS observations. These findings are leads for investigation, not actor attribution.
