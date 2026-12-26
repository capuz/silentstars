---
repo: "datasets/cervical-cancer"
name: "cervical-cancer"
description: "Cervical cancer occurrences"
readmeQualityOk: true
url: "https://github.com/datasets/cervical-cancer"
homepage: "https://datahub.io/machine-learning/cervical-cancer"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 6
forks: 11
openIssues: 0
closedIssues: 0
watchers: 7
contributors: 11
recentReleases: 0
createdAt: "2018-01-03T15:42:56Z"
lastCommitAt: "2026-12-26T20:30:54Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 85
undervaluedScore: 51
maintainers: ["rufuspollock"]
openGraphImageUrl: "https://opengraph.githubassets.com/1a0ece2c85f7cf7bc0939fe71dbb932035730729976905bdfc0ed122fdbfb80a/datasets/cervical-cancer"
---

Only 55 of 858 women, about one in 16, had a positive biopsy, and the Schiller test had flagged 48 of them, far more than any other screening test. The data covers patients at a hospital in Caracas, Venezuela: age, sexual history, smoking, contraception, sexually transmitted diseases and four test results. It is used to train models that predict cervical cancer risk.

## Data

This dataset was found on UCI under the name [Cervical cancer (Risk Factors) Data Set ](https://archive.ics.uci.edu/dataset/383/cervical+cancer+risk+factors)

The dataset was collected at 'Hospital Universitario de Caracas' in Caracas, Venezuela. 
The dataset comprises demographic information, habits, and historic medical records of 
858 patients. Several patients decided not to answer some of the questions because of 
privacy concerns (missing values).

* 858 instances
* 36 attributes
* Missing values: yes

Output data is located in directory called `data`

`data/cervical-cancer.csv`

Attributes are the same as they were in input data.

## Preparation

To get our output data several things are done to input data:
* missing values marked with "?" are replaced with ""(empty space)
