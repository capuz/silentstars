---
repo: "nasa-jpl/PropertyKindCalculus"
name: "PropertyKindCalculus"
description: "A Lean 4 formalization of René Dybkær's An Ontology on Property for Physical, Chemical, and Biological Systems (2009)"
readmeQualityOk: true
url: "https://github.com/nasa-jpl/PropertyKindCalculus"
homepage: "https://nasa-jpl.github.io/PropertyKindCalculus/"
language: "Lean"
languages: ["Lean"]
languagePcts: [99]
stars: 14
forks: 2
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 23
recentReleases: 0
createdAt: "2026-09-17T17:05:33Z"
lastCommitAt: "2026-12-15T17:02:52Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 88
undervaluedScore: 46
maintainers: ["devin-ai-integration[bot]", "NicolasRouquette"]
openGraphImageUrl: "https://opengraph.githubassets.com/93f0b1ae85327561cfd7365969cdb82dab652c10ee284a31d0d25f405789fe14/nasa-jpl/PropertyKindCalculus"
---

# PropertyKindCalculus

A Lean 4 formalization of **Dybkær's *[An Ontology on Property for Physical,
Chemical, and Biological Systems](https://github.com/nasa-jpl/PropertyKindCalculus/blob/HEAD/References/ontology-on-property.pdf)*** (2009),
extended with **Flater's full tracking of kinds of quantities**
([NIST Technical Note 1943](https://github.com/nasa-jpl/PropertyKindCalculus/blob/HEAD/References/NIST.TN.1943.pdf), Appendix C).

It continues a line of machine-checkable metrology modeling 
from the Object Management Group (OMG) Systems Modeling Language (SysML)
 Conceptual model of Quantities, Units, Dimensions and Values (QUDV),
then an OML/OWL2 metrology vocabulary grounded in Dybkær — and is the first in
which the *quantity calculus itself*, not just the taxonomy around it, is a
checked artifact. OWL2 captures the taxonomy (specialization, instantiation,
dimensional factoring) but is structurally unable to express the calculus: the
partial kind-interaction algebra, scale-type operator gating, extensivity, unit
conversion, or any algebraic *law* as a provable theorem. Lean has all of it
natively.
