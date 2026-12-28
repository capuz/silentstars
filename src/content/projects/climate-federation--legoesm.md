---
repo: "climate-federation/legoESM"
name: "legoESM"
description: "A differentiable Earth System Model in JAX — atmosphere, ocean, land, sea ice, lakes, coupler, end-to-end gradients."
readmeQualityOk: true
url: "https://github.com/climate-federation/legoESM"
homepage: "https://github.com/climate-federation/legoESM/blob/main/docs/user-guide/getting_started.md"
language: "Python"
languages: ["Python"]
languagePcts: [92]
stars: 181
forks: 38
openIssues: 39
closedIssues: 495
watchers: 1
contributors: 46
recentReleases: 0
createdAt: "2026-02-28T17:57:45Z"
lastCommitAt: "2026-12-28T16:12:39Z"
lastReleaseAt: "2026-08-15T22:13:34Z"
status: "thriving"
tags: []
healthScore: 98
undervaluedScore: 39
maintainers: ["gentine"]
openGraphImageUrl: "https://opengraph.githubassets.com/413126350f089bcefcc01224ea8207422795335972f34ed7e0c85ee6bd8eea20/climate-federation/legoESM"
discussionCount: 1
---

# legoESM 1.0

**A Differentiable Earth System Model in JAX**

legoESM is a fully differentiable Earth System Model spanning weather to
climate timescales. Built from scratch in JAX, it couples atmosphere, ocean,
land, sea ice, lakes and a tile-based surface coupler through one interface.
You can take `jax.grad` end to end through the coupled model, for variational
data assimilation, parameter estimation, sensitivity analysis and hybrid
AI–physics modelling. Dynamical cores, physics schemes, grids, vertical
coordinates and time integrators are swappable bricks, hence the "lego".

```mermaid
flowchart TB
    subgraph M["one JAX program"]
        ATM["atmosphere<br/>core + physics"] <--> CPL["coupler<br/>fluxes over surface tiles"]
        CPL <--> OCN["ocean"]
        CPL <--> ICE["sea ice"]
        CPL <--> LND["land and lakes"]
    end
    F["forcing and start state<br/>SST, gases, ozone, aerosol, ERA5"] --> ATM
    M --> OUT["output<br/>fields, budgets, manifest"]
    M -.->|"jax.grad"| G["gradients: fit parameters,<br/>assimilate data, train networks"]
```
