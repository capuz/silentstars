---
repo: "DarOneModel/DarOne.jl"
name: "DarOne.jl"
description: "a single-box version of the Darwin Model, built off of Gael Forget's MITgcmTools"
readmeQualityOk: true
url: "https://github.com/DarOneModel/DarOne.jl"
homepage: "https://daronemodel.github.io/DarOne.jl/"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook"]
languagePcts: [98]
stars: 9
forks: 3
openIssues: 13
closedIssues: 26
watchers: 1
contributors: 3
recentReleases: 2
createdAt: "2022-10-06T16:52:50Z"
lastCommitAt: "2026-12-10T15:50:40Z"
lastReleaseAt: "2026-12-08T17:05:19Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 92
undervaluedScore: 82
maintainers: ["barbara42", "nanophyto"]
openGraphImageUrl: "https://opengraph.githubassets.com/342bf2f79ca6e9fde012461355bf4af75de088a799c3cb9c2f239e8eadaaa021/DarOneModel/DarOne.jl"
---

# DarOne.jl

Built off of Gael Forget's MITgcmTools! (https://github.com/gaelforget/MITgcmTools.jl)

[DarOne.jl Documentation](https://daronemodel.github.io/DarOne.jl/build/getting_started/)
- [tutorials](https://daronemodel.github.io/DarOne.jl/build/beginner_tutorials/)
- [case studies](https://daronemodel.github.io/DarOne.jl/build/case_studies/)

Install the registered Julia package with:

```julia
using Pkg
Pkg.add("DarOne")
```

Documentation for the darwin3 MITgcm fortran model can be found [here](https://darwin3.readthedocs.io/en/latest/phys_pkgs/darwin_bacteria.html) 
##  Overview of program structure 

DarOne.jl is a tool for designing and running experiments simulating the marine microbiome within a single cube of water. The biogeochemical forcing is powered by the [MIT Darwin Model](https://darwinproject.mit.edu/), and DarOne.jl provides a Julia interface to build, configure, and run experiments with a simple, streamlined workflow. DarOne.jl is composed of two main parts:
