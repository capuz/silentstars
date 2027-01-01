---
repo: "hakanaktt/acadrust"
name: "acadrust"
description: "A pure Rust crate for reading, writing,inspecting and manipulating DXF/DWG files."
readmeQualityOk: true
url: "https://github.com/hakanaktt/acadrust"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 245
forks: 181
openIssues: 12
closedIssues: 687
watchers: 3
contributors: 87
recentReleases: 9
createdAt: "2026-01-20T13:06:59Z"
lastCommitAt: "2027-01-01T10:43:03Z"
lastReleaseAt: "2026-12-27T09:30:57Z"
status: "thriving"
tags: ["release_machine", "fork_magnet"]
healthScore: 99
undervaluedScore: 47
maintainers: ["HakanSeven12", "ramox81", "Crovitche-1623"]
openGraphImageUrl: "https://opengraph.githubassets.com/a407b66b8239b1823e5e36b30ac75769d73b61739b2e631a904a39962909dd89/hakanaktt/acadrust"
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
acadrust = "0.7.0"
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
