---
repo: "uapowerguardkit/outage-data-ua"
name: "outage-data-ua"
description: "Public repository of data on scheduled power outages in Ukraine."
originalDescription: "Публічне сховище даних про планові відключення електроенергії в Україні."
descriptionLang: "uk"
readmeQualityOk: true
url: "https://github.com/uapowerguardkit/outage-data-ua"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [84]
stars: 113
forks: 11
openIssues: 3
closedIssues: 11
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2025-11-06T07:20:46Z"
lastCommitAt: "2026-12-01T23:58:10Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 92
undervaluedScore: 44
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/103960a8e3e9aff38880a6d5c23ad804b82504b135c314d5a08dac4b3abd8fb6/uapowerguardkit/outage-data-ua"
---

# outage-data-ua

Public repository and tools for automatically collecting, parsing, visualizing (HTML), and automatically generating PNG images of charts of scheduled and emergency power outages in Ukraine.

The project pulls data from the open web pages of providers and stores it in JSON "as is" in the `data/` directory. This data is then rendered in a fixed HTML template and converted into PNG images, which are saved in `images/<region>/gpv-x-x.png`.

---

## Data format
Each region is stored in the file `data/<region>.json`. Basic structure (abridged):

```json
{
  "regionId": "kyiv",
  "regionAffiliation": "Kyiv City",
  "lastUpdated": "2025-11-06T11:41:56.430Z",
  "fact": { "updateFact": "06.11.2025 09:09" },
  "preset": { "updateFact": "04.11.2025 18:00" },
  "attention": { "text": "..." },
  "lastUpdateStatus": { "status": "parsed", "ok": true, "code": 200, "message": null, "at": "2025-11-06T11:41:56.430Z", "attempt": 5 },
  "meta": { "schemaVersion": "1.0.0", "contentHash": "...", "attentionHash": "..." }
}
```
