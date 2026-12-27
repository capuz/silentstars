---
repo: "salkj/Automated-Curriculum-Learning"
name: "Automated-Curriculum-Learning"
description: "Fusing Automated Curriculum Learning with Neural Network with Bandits, Policy Gradients, and Hierarchical Reinforcement Learning"
readmeQualityOk: true
url: "https://github.com/salkj/Automated-Curriculum-Learning"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook", "HTML"]
languagePcts: [54, 46]
stars: 9
forks: 1
openIssues: 2
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2018-06-24T15:03:11Z"
lastCommitAt: "2026-12-27T15:40:49Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 80
undervaluedScore: 30
maintainers: ["salkj"]
openGraphImageUrl: "https://opengraph.githubassets.com/d1dd82e24d7b74b0ee592960c25bd2524b78acfef93a728b6d8c0b530959581e/salkj/Automated-Curriculum-Learning"
---

# Automated Curriculum Learning

A *teacher* decides which task a learning *student* practises next, using the
student's learning progress. This repository has bandit and learning-progress teachers,
three students, and a seeded experiment runner that compares teachers at equal cost
with proper statistics.

It started as the code for my MSc thesis (Computational Statistics and Machine
Learning, UCL, 2018). The original notebooks, HTML exports and TSCL scripts are in the
git history at `c7efdd6`. This version replaces them with a tested package, fixes bugs
that affected the thesis results, and changes the evaluation methodology (both
described below). A revised edition of the thesis, with an audit of the 2018 code and
the new experiments below, is in
[salkj/msc_ucl_thesis](https://github.com/salkj/msc_ucl_thesis)
(`Salkey-MSc-thesis-revised-2026.pdf`; the submitted 2018 PDF is kept unchanged).
