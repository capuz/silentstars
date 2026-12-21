---
repo: "uapowerguardkit/outage-data-ua"
name: "outage-data-ua"
description: "A public repository of data on scheduled electricity outages in Ukraine."
originalDescription: "Публічне сховище даних про планові відключення електроенергії в Україні."
descriptionLang: "uk"
readmeQualityOk: true
url: "https://github.com/uapowerguardkit/outage-data-ua"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [89]
stars: 118
forks: 16
openIssues: 0
closedIssues: 18
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2025-11-06T07:20:46Z"
lastCommitAt: "2026-12-21T14:41:32Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 46
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/19156e76abbf48cba4637fe206367087da700ec855ad1f29d993b761544aa686/uapowerguardkit/outage-data-ua"
---

# outage-data-ua

A public repository and tools for automatically collecting, parsing, visualizing (HTML), and automatically generating PNG images of charts for scheduled/emergency electricity outages in Ukraine.

The project retrieves data from public web pages of providers and stores it in JSON "as is" in the `data/` directory. This data is then displayed in a fixed HTML template and converted into PNG images, which are saved in `images/<region>/gpv-x-x.png`.

---

## Data format
Each region is stored in a file `data/<region>.json`. Basic structure (abridged):

```json
{
  "regionId": "kyiv",
  "regionAffiliation": "м. Київ",
  "lastUpdated": "2025-11-06T11:41:56.430Z",
  "fact": { "updateFact": "06.11.2025 09:09" },
  "preset": { "updateFact": "04.11.2025 18:00" },
  "attention": { "text": "..." },
  "lastUpdateStatus": { "status": "parsed", "ok": true, "code": 200, "message": null, "at": "2025-11-06T11:41:56.430Z", "attempt": 5 },
  "meta": { "schemaVersion": "1.0.0", "contentHash": "...", "attentionHash": "..." }
}
```
