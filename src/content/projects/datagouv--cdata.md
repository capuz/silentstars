---
repo: "datagouv/cdata"
name: "cdata"
description: "Frontend application for data.gouv.fr, France Open Data platform."
readmeQualityOk: true
url: "https://github.com/datagouv/cdata"
language: "Vue"
languages: ["Vue", "TypeScript"]
languagePcts: [57, 42]
topics: ["government", "open-data"]
stars: 15
forks: 11
openIssues: 24
closedIssues: 49
watchers: 5
contributors: 19
recentReleases: 0
createdAt: "2024-10-16T13:05:11Z"
lastCommitAt: "2026-12-07T10:30:47Z"
lastReleaseAt: "2026-02-20T09:37:23Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 92
undervaluedScore: 70
maintainers: ["ThibaudDauce", "nicolaskempf57", "abulte"]
openGraphImageUrl: "https://opengraph.githubassets.com/40400cc860f696ab6d92e4048ff972e5ef951ac26e239fa01565f60dd40553f4/datagouv/cdata"
---

# cdata

**cdata** is the frontend application for [data.gouv.fr](https://www.data.gouv.fr), France's Open Data platform.

## Legal

cdata uses the Official french government's design system ([DSFR](https://github.com/GouvernementFR/dsfr)). Some of its content is only available for French public services.
If you aren't a French public service, you must not use :
- the marianne font, it isn't an open-source font
- the identity elements provided by the DSFR, colors, logos, etc.
You can find more details in the [DSFR README](https://github.com/GouvernementFR/dsfr/tree/main?tab=readme-ov-file#licence-et-droit-dutilisation).

These elements are removed from cdata when the global configuration `isFrenchGovernment` is `false`.

cdata includes its own set of private illustrations and images. They aren't available with the MIT license and shouldn't be used by other entities.
They are located in the `public` directory.

If you want to fork cdata, you must :
- set `isFrenchGovernment` in `nuxt.config.ts` to false
- replace the illustration and images used in your fork
- use a different color scheme of the one used by data.gouv.fr
- remove all reference to French public services
