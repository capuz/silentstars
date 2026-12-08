---
repo: "logictensornetworks/logictensornetworks"
name: "logictensornetworks"
description: "Deep Learning and Logical Reasoning from Data and Knowledge"
readmeQualityOk: true
url: "https://github.com/logictensornetworks/logictensornetworks"
language: "Python"
languages: ["Python", "Jupyter Notebook"]
languagePcts: [70, 30]
topics: ["machinelearning", "tensorflow", "logic-programming", "fuzzy-logic"]
stars: 377
forks: 72
openIssues: 11
closedIssues: 38
watchers: 12
contributors: 7
recentReleases: 0
createdAt: "2018-07-07T20:50:18Z"
lastCommitAt: "2026-12-08T18:02:46Z"
lastReleaseAt: "2022-03-03T09:30:49Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 90
undervaluedScore: 34
maintainers: ["mspranger", "sbadredd"]
openGraphImageUrl: "https://opengraph.githubassets.com/1ea4609d6a3a2b0e8ba2fc0619beda6a18c3868489c4602913dceddc77244628/logictensornetworks/logictensornetworks"
---

# Logic Tensor Networks (LTN)


Logic Tensor Network (LTN) is a neurosymbolic framework that supports querying, learning and reasoning with both rich data and rich abstract knowledge about the world.
LTN uses a differentiable first-order logic language, called Real Logic, to incorporate data and logic. The figure below describes features of Real Logic.

This repository contains the original implementation of LTN in TensorFlow 2. The [example page](https://github.com/logictensornetworks/logictensornetworks/tree/master/examples) gives a non-exhaustive list of projects that use LTN. 
Also, check out the [PyTorch implementation](https://github.com/tommasocarraro/LTNtorch) by Tommaso Carraro.

## Description



LTN converts Real Logic formulas (e.g. `∀x(cat(x) → ∃y(partOf(x,y)∧tail(y)))`) into [TensorFlow](https://www.tensorflow.org/) computational graphs.
Such formulas can express complex queries about the data, prior knowledge to satisfy during learning, statements to prove ... The next two figures describe how Real Logic sentences can represent computational graphs (inputs are on the left, outputs are on the right).
