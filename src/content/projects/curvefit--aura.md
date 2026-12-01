---
repo: "curvefit/aura"
name: "aura"
description: "File format for market data. 3x smaller than Parquet. Bit-exact. Zero tuning."
readmeQualityOk: true
url: "https://github.com/curvefit/aura"
language: "C"
languages: ["C", "Python"]
languagePcts: [51, 29]
topics: ["arrow", "c", "columnar", "compression", "entropy-coding", "file-format", "high-frequency-trading", "market-data", "order-book", "parquet-alternative"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 18
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-06-04T20:07:10Z"
lastCommitAt: "2026-12-01T08:06:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 59
maintainers: ["curvefit"]
openGraphImageUrl: "https://opengraph.githubassets.com/ede8be40197ae53613ea9af0932c0e0fc673fe4c89fd76aa8d200c5ac7d468b8/curvefit/aura"
---

# Aura

**The file format for market data.** 3x smaller than Parquet. Bit-exact. Zero tuning.

Measured on 13 public files below (one day each of trades, quotes and order books from five providers, plus one sensor log):

- **3.2x smaller than Parquet** with zstd over all 13 files (2.0x to 5.3x per file), and 2.5x to 4.2x smaller than Databento's DBN with zstd on the same records.
- **Faster to read than Parquet on trades and quotes** (8 files): full reads 1.4x to 3.3x as fast on one thread and 1.4x to 3.2x as fast on 3 threads; time-range reads 10x to 31x as fast.
- **Bit-exact.** Column names and order, types, values (floats bit for bit, NaN and `-0.0` included) and nulls come back as written.
- **Zero tuning.** `aura.write(path, table)` finds the structure of every column from the data.

**Order books are the exception:** full reads of 3 of the 4 order-book files are still slower than Parquet's (Parquet reads them 1.4x to 2.6x as fast on one thread, 1.4x to 2.9x on 3 threads), though their time-range reads are faster.
