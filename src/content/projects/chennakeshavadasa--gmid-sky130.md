---
repo: "chennakeshavadasa/gmid_SKY130"
name: "gmid_SKY130"
description: "A collection of gmid scripts and Data to plot various parameters needed for gm/id based design methodology using open source tools and Google SkyWater 130nm PDK"
readmeQualityOk: true
url: "https://github.com/chennakeshavadasa/gmid_SKY130"
language: "Python"
languages: ["Python"]
languagePcts: [83]
stars: 21
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-10-15T09:51:06Z"
lastCommitAt: "2026-12-20T14:53:13Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 73
undervaluedScore: 35
maintainers: ["claude", "chennakeshavadasa"]
openGraphImageUrl: "https://opengraph.githubassets.com/c1e3383631cf6e9b507fedd4abd27c4f071e3745a45d2eef77883ddb98cd4519/chennakeshavadasa/gmid_SKY130"
---

# gmid_SKY130

**gm/ID characterization data and plotting scripts for the SkyWater SKY130 open-source PDK.**

> **Warning**
>
> **Superseded dataset with known errors (checked 2026-12).** Known problems in the data here:
> - **All data was simulated at the `ff` corner, not typical**: the benches loaded
>   `sky130.lib.spice ff`. Example: nfet_01v8, W/L = 2/1 µm, V_DS = 0.9 V, I_D = 2 µA: data V_GS = 0.6375 V,
>   which matches ff (0.6374 V); tt gives 0.6566 V. The benches now load `tt`; the data was not regenerated.
> - **`Design-Files/` had no bench for `pfet3_01v8_hvt`** but one for `nfet_01v8_hvt`, a device
>   SKY130 does not have. It is replaced by `gmid_pmos_1v8_hvt_tb.sch`. No benches are included for the
>   g5v0d10v5 devices.
> - Capacitances are the model's operating-point values, which leave out overlap/fringe capacitance
>   (SKY130 nfet_01v8, W/L = 5/0.5 µm: op Cgg 13.1 fF vs 15.5 fF from AC; op Cgd 0.018 fF vs 1.21 fF):
>   fT is overstated and Cgd is understated.
