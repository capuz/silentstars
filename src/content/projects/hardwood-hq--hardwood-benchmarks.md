---
repo: "hardwood-hq/hardwood-benchmarks"
name: "hardwood-benchmarks"
description: "Performance benchmarks testing Hardwood and parquet-java on different workloads"
readmeQualityOk: true
url: "https://github.com/hardwood-hq/hardwood-benchmarks"
language: "Java"
languages: ["Java", "Python"]
languagePcts: [55, 22]
stars: 6
forks: 5
openIssues: 3
closedIssues: 2
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-06-05T13:47:18Z"
lastCommitAt: "2026-12-14T19:53:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 86
undervaluedScore: 58
maintainers: ["gunnarmorling", "Gerrrr"]
openGraphImageUrl: "https://opengraph.githubassets.com/54e6cb6ae9f8b5c716cf40318428c31a0e0277b14eb5cd84d5fb4e275858482c/hardwood-hq/hardwood-benchmarks"
---

# hardwood-benchmarks

Benchmarks for [Hardwood](https://github.com/hardwood-hq/hardwood): Hardwood against
[parquet-java](https://github.com/apache/parquet-java) and other readers for published
results, and one Hardwood version against another for regressions. Depends only on
`hardwood-core` and the contenders' libraries as Maven artifacts.

## Quick start

Needs JDK 21 or newer (tested on 25); the Maven wrapper is bundled.

```sh
./run-flat.sh --help     # flags, the benchmark's recipe, its regression preset
./run-flat.sh --gate     # check every contender produces the same result, no timing
./run-flat.sh            # benchmark
```

Each benchmark acquires its data on first run and reuses it after. Data lives under
`target/`, which `./mvnw clean` wipes; `run-flat.sh --data-dir` and `run-nested.sh --file`
point at a persistent location instead.

`hardwood-core` resolves at `<hardwood.version>` in `pom.xml`, or at `--hardwood-version`.
Releases come from Maven Central; a `-SNAPSHOT` must be installed from a Hardwood checkout
first with `./mvnw -pl core -am install -Dquick`.
