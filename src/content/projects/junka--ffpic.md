---
repo: "junka/ffpic"
name: "ffpic"
description: "image decode project for hands-on learning"
readmeQualityOk: true
url: "https://github.com/junka/ffpic"
language: "C"
languages: ["C"]
languagePcts: [91]
topics: ["images", "sdl2", "heif", "hevc", "webp", "jpeg"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2021-10-08T16:20:48Z"
lastCommitAt: "2026-12-07T13:50:55Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 88
undervaluedScore: 63
maintainers: ["junka"]
openGraphImageUrl: "https://opengraph.githubassets.com/88951cd4ed53e10e1243c02034a8cd65e35e99fddca50a8a0380ce5c78af071e/junka/ffpic"
---

### For on-hands learning, with no third-party image codec dependency

For all kinds of images, we treat the data as two parts. `format meta` and `raw coded data`.
The format meta is typically a file header (or a set of ISOBMFF boxes for HEIF-style containers)
describing layout, colour, and geometry.  The raw coded data is quantized, transformed, and
entropy coded pixel payload.

There is no secret in image compression tech.  With knowledge of these two parts, we can decode
an image all by ourselves — that is exactly what this repository does: every decoder is hand
written against the ISO / RFC specification it targets.

A suggested learning order:

```
bmp -> pnm (pbm/pgm/ppm/pam) -> gif -> tga -> png -> tiff -> jpeg -> webp -> heif -> avif
```

Each step piles one more layer of complexity on the previous.  GIF/TGA/PNM can be read before
JPEG as they do not require DCT or entropy coding.

#### Tutorial / 教程

The [wiki](https://github.com/junka/ffpic/wiki) walks through the code in that order, one lesson
at a time, in English and Chinese: read a piece of the spec, then the C that implements it.

[wiki](https://github.com/junka/ffpic/wiki) 按上面的顺序逐课讲解这份代码（中英双语）：先读一段规范，再读实现它的 C 代码。
