---
repo: "bbeckley-hub/saurus-fsspec"
name: "saurus-fsspec"
description: "fsspec backend for streaming the SAURUS Staphylococcus aureus database into pandas"
readmeQualityOk: true
url: "https://github.com/bbeckley-hub/saurus-fsspec"
homepage: "https://www.saurus-db.org"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["bioinformatics", "fsspec", "genomics", "genomics-surveillance", "mrsa", "pandas", "pandas-dataframe", "pandas-dataframes", "pandas-python", "staphylococcusaureus"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-09-02T15:33:31Z"
lastCommitAt: "2026-12-29T17:08:36Z"
lastReleaseAt: "2026-11-12T17:03:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 71
undervaluedScore: 23
maintainers: ["bbeckley-hub"]
openGraphImageUrl: "https://opengraph.githubassets.com/831f09aa9eeab91bad573e7da13af58914b00b041e9d0591aa3f819580f43fea/bbeckley-hub/saurus-fsspec"
---

# saurus-fsspec

fsspec backend for streaming the SAURUS *Staphylococcus aureus* genomic
surveillance database into pandas.

Stream the SAURUS master table and individual typing modules directly
from [saurus-db.org](https://saurus-db.org/) without installing the
15 MB SAURUS-CLI data bundle. Uses the standard fsspec protocol
interface, so `saurus://` URLs work anywhere fsspec does: pandas,
dask, pyarrow, and any other consumer of the registry.

---

## The SAURUS ecosystem

SAURUS has three entry points. Each covers a different usage pattern.
