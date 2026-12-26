---
repo: "AzAvalon/lamelle"
name: "lamelle"
description: "Rust whole-slide image reader: local files and object stores (S3) read in place, per-format fetch strategies, disk cache, Deep Zoom"
readmeQualityOk: true
url: "https://github.com/AzAvalon/lamelle"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
stars: 25
forks: 1
openIssues: 4
closedIssues: 8
watchers: 0
contributors: 3
recentReleases: 3
createdAt: "2026-11-16T16:52:44Z"
lastCommitAt: "2026-12-26T20:36:30Z"
lastReleaseAt: "2026-12-23T14:00:44Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 92
undervaluedScore: 45
maintainers: ["AzHicham", "semantic-release-bot"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1460301414/887418ef-4e61-4141-9d2f-e9eaac04f6e3"
---

lamelle reads whole-slide images: the very large image pyramids of digital pathology. It is
written in Rust. It reads local files, and files in object storage (S3, GCS, Azure, HTTP),
without downloading them first.

- **18 formats, one API.** Aperio SVS, generic, Philips, Huron, Trestle and OME TIFF, ARGOS,
  Leica SCN, Roche BIF, Hamamatsu NDPI, VMS and VMU, 3DHISTECH MIRAX, DICOM WSI, Olympus VSI,
  Zeiss CZI, Philips iSyntax and KFBio KFB. The format is found from the file's content; VSI
  and MIRAX also by their extension.
- **Built for servers.** A `Slide` is a cheap handle that every thread can share. An engine
  holds one tile cache and one pool of decode threads for all its slides.
- **Fast on object storage.** A read fetches only the bytes it needs, in as few requests as it
  can. Fetched bytes can be kept in memory and on disk.
- **Close to OpenSlide.** The same names for the properties it gives, and the same levels except on
  Roche BIF. The same JPEG pixels as OpenSlide 4.0.1, apart from a few cases (see the
  [crate README](https://github.com/AzAvalon/lamelle/blob/HEAD/crates/lamelle/README.md#pixels-and-openslide)).
