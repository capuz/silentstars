---
repo: "themains/piedomains"
name: "piedomains"
description: "Classify what a website is about from its domain and homepage text: 44 categories with calibrated probabilities"
readmeQualityOk: true
url: "https://github.com/themains/piedomains"
homepage: "https://themains.github.io/piedomains/"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook"]
languagePcts: [81]
topics: ["domain-classification", "nlp", "probability-calibration", "python", "text-classification", "website-classification"]
stars: 17
forks: 2
openIssues: 8
closedIssues: 11
watchers: 3
contributors: 8
recentReleases: 2
createdAt: "2022-02-19T07:33:57Z"
lastCommitAt: "2026-12-24T10:49:24Z"
lastReleaseAt: "2026-12-10T18:37:12Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 68
maintainers: ["soodoku", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3748ad2df8f361af830056c24f006013b1ffc2aee274d87e438090bb2cdf8144/themains/piedomains"
---

# piedomains: what is this website about?

Guess what a website is about from its homepage.

Give it a list of domains. It fetches each homepage, reads the text, and returns
one of 44 categories with a calibrated probability.

```python
from piedomains import DomainClassifier

classifier = DomainClassifier()
run = classifier.classify(["nytimes.com", "wikipedia.org"])

for r in run["results"]:
    if r["status"] == "ok":
        print(f"{r['domain']:16s} {r['category']:10s} {r['confidence']:.3f}")
    else:
        print(f"{r['domain']:16s} failed: {r['error_code']}")

# nytimes.com      news       0.998
# wikipedia.org    library    0.592
```

A domain that could not be fetched comes back with `category` set to `None` and
a reason in `error_code`, so check `status` before reading a label. Homepages
change, so the exact probabilities move a little between runs.

## Install

```bash
pip install piedomains
```

Python 3.13 or newer. Model weights download from
Hugging Face on first use and cache locally. Each release loads the versions it was
tested with; to load another, name a Hugging Face commit, tag or branch:
