---
repo: "hakanaktt/acadrust"
name: "acadrust"
description: "A pure Rust crate for reading, writing,inspecting and manipulating DXF/DWG files."
readmeQualityOk: true
url: "https://github.com/hakanaktt/acadrust"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 225
forks: 167
openIssues: 16
closedIssues: 546
watchers: 3
contributors: 76
recentReleases: 9
createdAt: "2026-01-20T13:06:59Z"
lastCommitAt: "2026-12-22T10:37:29Z"
lastReleaseAt: "2026-11-29T17:24:16Z"
status: "thriving"
tags: ["release_machine", "fork_magnet"]
healthScore: 99
undervaluedScore: 47
maintainers: ["HakanSeven12", "schoeller", "Hokkkai"]
openGraphImageUrl: "https://opengraph.githubassets.com/db6c949e2d7ad7dafc1a47e4ebf976842390d0ff5aa413774cb73d845b4d434c/hakanaktt/acadrust"
discussionCount: 0
---

# acadrust

See [third-party notices](https://github.com/hakanaktt/acadrust/blob/HEAD/THIRD_PARTY_NOTICES.md) for DWG code provenance and attribution.

**A pure Rust crate for reading, writing, and inspecting CAD files.**

acadrust handles ASCII and binary DXF plus native binary DWG without requiring
an installed CAD application. File support spans DXF and DWG R12 through R2018+.

## Quick Start

```toml
[dependencies]
acadrust = "0.6.9"
```

```rust
use acadrust::{DxfReader, DxfWriter};

fn main() -> acadrust::Result<()> {
    let doc = DxfReader::from_file("input.dxf")?.read()?;
    println!("{} entities", doc.entities().count());

    DxfWriter::new(&doc).write_to_file("output.dxf")?;
    Ok(())
}
```

`DxfReader` detects ASCII and binary input automatically. To produce binary
DXF, use `DxfWriter::new_binary(&doc)`.
