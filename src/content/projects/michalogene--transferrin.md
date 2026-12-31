---
repo: "Michalogene/transferrin"
name: "transferrin"
description: "Call Rust crates from Blood through generated bindings that refuse what they cannot prove safe"
readmeQualityOk: true
url: "https://github.com/Michalogene/transferrin"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
topics: ["bindgen", "blood", "codegen", "ffi", "memory-safety", "rust", "rustdoc"]
stars: 1
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-27T09:41:43Z"
lastCommitAt: "2026-12-27T09:40:05Z"
lastReleaseAt: "2026-12-27T09:41:54Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 78
undervaluedScore: 14
maintainers: ["Michalogene"]
openGraphImageUrl: "https://opengraph.githubassets.com/b5546a6396acd65bcc2114daf92870125b3e52836244b5394d1cde29ca4799d1/Michalogene/transferrin"
promoted: true
postedAt: "2026-12-30T01:52:39.612Z"
---

# transferrin

Use Rust crates from a [Blood](https://github.com/anomalyco/blood) project without writing FFI bindings by hand — named after the protein that carries iron safely in blood.

```console
$ blood new shop && cd shop
$ transferrin add ammonia
ammonia 4.2.7: 3 of 59 public functions (5%), and 0 more from traits, constants and fields
Built crates/vendor/lib (29.9 MB before linking)
Blood sees it as `crates.ammonia`. What is missing: transferrin report ammonia
```

```blood
provide { crates.Rust } {
    let safe = crates.ammonia.clean("Holds <i>300 ml</i>. <script>steal()</script>")
    assert safe == "Holds <i>300 ml</i>. "
}
```

`transferrin` reads a crate's rustdoc JSON, generates a thin `extern "C"` Rust bridge and typed Blood wrappers, verifies both sides with `rustc`, LLVM IR `Drop` analysis, and `blood check`, and links the static library into your project. Anything that cannot be proven memory-safe across the boundary is left out, and `transferrin report <crate>` explains why.
