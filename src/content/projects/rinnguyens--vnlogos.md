---
repo: "RinNguyens/vnlogos"
name: "vnlogos"
description: "Logos of Vietnamese banks and merchant brands, with colours, statement spellings and MCCs. npx CLI, npm package, React components and a shadcn registry."
readmeQualityOk: true
url: "https://github.com/RinNguyens/vnlogos"
homepage: "https://rinnguyens.github.io/vnlogos/"
language: "JavaScript"
languages: ["JavaScript", "CSS"]
languagePcts: [72, 20]
stars: 87
forks: 15
openIssues: 7
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 2
createdAt: "2026-11-28T11:40:30Z"
lastCommitAt: "2026-11-29T12:23:51Z"
lastReleaseAt: "2026-11-29T10:34:48Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 30
maintainers: ["RinNguyens", "thgiang"]
openGraphImageUrl: "https://opengraph.githubassets.com/0108b544557e22b70cab5007030fe7e905ebece5c0f954a2885e5a0ed238597b/RinNguyens/vnlogos"
---

---

The logos people see on Vietnamese card statements, with the data around them: brand colours, the spellings banks print, merchant category codes and a matcher that turns `POS GS25 HCM` into GS25. Plus dishes and line icons of every province, drawn for vnlogos. Add them with one `npx` command, import the npm package, or link a file from a CDN. No dependencies.

| | | Files | License |
| --- | ---: | --- | --- |
| **Banks** | 39 | Wordmark, SVG where published, plus a one-colour mask | Trademark of each bank |
| **Merchant brands** | 179 | 512 px square tile, in 23 categories | Trademark of each brand |
| **Dishes** | 36 | SVG icon and round seal, 12 per region | MIT, drawn for vnlogos |
| **Line icons** | 496 | 24 px SVG in `currentColor`, 16 per province for 31 provinces | MIT, drawn for vnlogos |

## Quick start

Write React components into your project. No install, the logo travels inside the file:

```bash
npx vnlogos add vcb highlands pho-bo
```

```tsx
import { VcbLogo } from "@/components/logos/vcb";
import { HighlandsLogo } from "@/components/logos/highlands";

<VcbLogo height={24} />
<VcbLogo variant="mono" tint="#fff" />
<HighlandsLogo size={40} />
```
