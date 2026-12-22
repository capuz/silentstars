---
repo: "littlecedar/sparkrun-recipe-registry"
name: "sparkrun-recipe-registry"
description: "Spark Arena Recipe Registry"
readmeQualityOk: true
url: "https://github.com/littlecedar/sparkrun-recipe-registry"
language: "Python"
languages: ["Python"]
languagePcts: [90]
stars: 6
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2026-08-11T03:21:49Z"
lastCommitAt: "2026-12-22T20:07:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 80
undervaluedScore: 40
maintainers: ["padthaitofuhot"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1330451716/92a96f06-9f9b-4af7-8d8e-94aaad7bf3f5"
fundingLinks: ["PATREON:https://patreon.com/littlecedar"]
---

---
**Little Cedar Group recipe registry** for [Sparkrun][sparkrun] — recipes we run on our 6-node DGX Spark cluster.

[Little Cedar Group][littlecedar] · [Spark Arena][spark-arena] · [Sparkrun docs][sparkrun-docs] · [Mad Science](https://github.com/littlecedar/sparkrun-recipe-registry/blob/HEAD/mad-science/README.md) · [Testing Methodology](https://github.com/littlecedar/sparkrun-recipe-registry/blob/HEAD/mad-science/METHODOLOGY.md)

# Install the Registry

```bash
sparkrun registry add @littlecedar https://github.com/littlecedar/sparkrun-registry
sparkrun registry trust @littlecedar   # after reviewing the recipes
```

# Run Little Cedar Group's Recipes

> **Important**
>
> A `📜` recipe needs the upstream model release accepted on Hugging Face and `HF_TOKEN` set; see [License Policy](#license-policy).

Recipes are addressed with the `@littlecedar` prefix.

```bash
sparkrun list @littlecedar                  # list recipes
sparkrun show @littlecedar/<recipe>         # VRAM requirements
sparkrun run @littlecedar/<recipe>
```
