---
repo: "ParthJadhav/Rust_Search"
name: "Rust_Search"
description: "Find files and directories in Rust by name, extension, size and date. Embed recursive search in your app with SearchBuilder."
readmeQualityOk: true
url: "https://github.com/ParthJadhav/Rust_Search"
homepage: "https://www.parthjadhav.com/products/rust-search"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["rust", "crate", "fast", "filesearch", "filesystem", "hacktoberfest", "library", "recursive-algorithm", "rust-lang", "search-algorithm"]
stars: 196
forks: 18
openIssues: 3
closedIssues: 16
watchers: 2
contributors: 7
recentReleases: 2
createdAt: "2022-10-29T06:55:19Z"
lastCommitAt: "2026-12-17T10:19:02Z"
lastReleaseAt: "2026-12-17T10:21:24Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 75
undervaluedScore: 30
maintainers: ["ParthJadhav"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/559135242/e80c701c-8394-40a5-b4ba-1bd2b85c0ae9"
---

# Rust Search

Find files by name, path or metadata in a Rust application. Stop at the first match, stream a large tree in parallel, or search a snapshot as someone types.

```sh
cargo add rust_search
```

Rust Search **2.2.1** supports Rust 1.68 with compatible dependency versions. For older toolchains, see the [tested lockfile](https://github.com/ParthJadhav/Rust_Search/blob/2.2.1/ci/msrv/Cargo.lock) and [upgrade notes](https://github.com/ParthJadhav/Rust_Search/blob/2.2.1/CHANGELOG.md).

## Find route files

Find `route.js` and `route.ts` under a project. Skip dependency and build directories before descending into them.

```rust
use rust_search::Search;

let routes = Search::in_dir(".")
    .name_exact("route")
    .extensions(["js", "ts"])
    .exclude_dirs(["node_modules", "target"]);

for entry in routes.walk()? {
    println!("{}", entry?.path().display());
}
# Ok::<(), rust_search::SearchError>(())
```

`walk()` is lazy by default. It returns native directory entries and reports errors. Use `.next().transpose()?` to get the first match, or `.sorted_paths()?` for a reproducible list.
