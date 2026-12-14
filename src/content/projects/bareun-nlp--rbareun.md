---
repo: "bareun-nlp/RBareun"
name: "RBareun"
description: "R library for bareun NLP"
originalDescription: "R library for bareun NLP"
descriptionLang: "ko"
readmeQualityOk: true
url: "https://github.com/bareun-nlp/RBareun"
language: "R"
languages: ["R"]
languagePcts: [95]
stars: 7
forks: 1
openIssues: 1
closedIssues: 2
watchers: 2
contributors: 5
recentReleases: 1
createdAt: "2022-12-15T08:13:34Z"
lastCommitAt: "2026-12-14T09:37:20Z"
lastReleaseAt: "2026-11-24T13:41:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 54
maintainers: ["gih2yun"]
openGraphImageUrl: "https://opengraph.githubassets.com/54687da8596550b1fb78fa477a6faaaf17e382f4aa7c10902f8e19ef238e8b34/bareun-nlp/RBareun"
---

# RBareun

* R package for bareun
* About bareun: https://bareun.ai/

## Installation

Once it is published on CRAN, install it as follows.

```r
install.packages("bareun")
```

Install the development version from GitHub.

```r
install.packages('devtools')
install.packages(c('curl', 'httr', 'jsonlite'))
devtools::install_github("bareun-nlp/RBareun")
```

## Functions

- tagger: Call the Bareun server to analyze sentence(s)
- postag: Output the syllables and tag list of the analyzed result/sentence
- pos: Output the analyzed result/sentence as a list of syllable/tag strings
- morphs: Output the syllable list of the analyzed result/sentence
- nouns: Output the noun list of the analyzed result/sentence
- verbs: Output the verb list of the analyzed result/sentence
- as_json_string: Output the analysis result as a JSON string
- print_as_json: Print the analysis result as readable JSON on screen
- dict_list: List registered user dictionaries
- get_dict: Get a user dictionary
- print_dict_all: View the contents of a user dictionary
- build_dict_set: Create a new set
- make_custom_dict: Create and register a new user dictionary
- remove_custom_dict: Delete user dictionary(s)
- set_key:…
