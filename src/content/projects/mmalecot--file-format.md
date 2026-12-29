---
repo: "mmalecot/file-format"
name: "file-format"
description: "Crate for determining the file format of a given file or stream"
readmeQualityOk: true
url: "https://github.com/mmalecot/file-format"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["rust", "file-format", "file-type", "magic-number", "media-type", "mime"]
stars: 144
forks: 27
openIssues: 0
closedIssues: 38
watchers: 5
contributors: 13
recentReleases: 0
createdAt: "2021-10-03T13:02:06Z"
lastCommitAt: "2026-12-29T11:57:37Z"
lastReleaseAt: "2022-11-30T01:08:58Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 89
undervaluedScore: 45
maintainers: ["mmalecot", "joszamama", "Its-Just-Nans"]
openGraphImageUrl: "https://opengraph.githubassets.com/3119a9152d0e05bd74dbedb5581fd54c91ba065d5a1eea7689a6c68485276dab/mmalecot/file-format"
---

# file-format

Crate for determining the file format of a given file or stream.

It provides a variety of functions for identifying a wide range of file formats, including ZIP,
Compound File Binary (CFB), Extensible Markup Language (XML) and more.

It checks the signature of the file to determine its format and intelligently employs specific
readers when available for accurate identification. If the signature is not recognized, the crate
falls back to the default file format, which is Arbitrary Binary Data (BIN).

## Examples

Determines from a file:

```rust
use file_format::{FileFormat, Kind};

let fmt = FileFormat::from_file("fixtures/document/sample.pdf")?;
assert_eq!(fmt, FileFormat::PortableDocumentFormat);
assert_eq!(fmt.name(), "Portable Document Format");
assert_eq!(fmt.short_name(), Some("PDF"));
assert_eq!(fmt.media_type(), "application/pdf");
assert_eq!(fmt.extension(), "pdf");
assert_eq!(fmt.kind(), Kind::Document);
```

Determines from bytes:
