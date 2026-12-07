---
repo: "OpenVisualCloud/SVT-JPEG-XS"
name: "SVT-JPEG-XS"
description: "Welcome to the SVT JPEG XS codec Repository."
readmeQualityOk: true
url: "https://github.com/OpenVisualCloud/SVT-JPEG-XS"
language: "C"
languages: ["C", "C++"]
languagePcts: [60, 23]
stars: 105
forks: 28
openIssues: 0
closedIssues: 18
watchers: 13
contributors: 20
recentReleases: 1
createdAt: "2024-03-08T07:57:03Z"
lastCommitAt: "2026-12-07T12:34:14Z"
lastReleaseAt: "2026-10-30T14:04:57Z"
status: "thriving"
tags: []
healthScore: 98
undervaluedScore: 49
maintainers: ["Grzegorz-Rys", "danrobbo", "lilith"]
openGraphImageUrl: "https://opengraph.githubassets.com/6484722af118c54a5d7890e09bf95780758463549f728c1a9ae66666f6ae2bd1/OpenVisualCloud/SVT-JPEG-XS"
---

# Intel&reg; JPEG-XS Library

## License

Scalable Video Technology is licensed under the OSI-approved BSD+Patent license. See [LICENSE](https://github.com/OpenVisualCloud/SVT-JPEG-XS/blob/HEAD/LICENSE.md) for details.

## Notice

You are solely responsible for determining if your use of jpeg-xs requires any additional licenses.
Intel is not responsible for obtaining any such licenses, nor liable for any licensing fees due, in connection with your use of jpeg-xs.

## Overview

This library is implementation of ISO/IEC 21122 protocol.

## Environment and Requirements

Encoder/Decoder sample app and libraries requirements:

- Any CPU that supports the x86-64 instruction set
- AArch64 (NEON) is community-maintained, see [AArch64 support](#aarch64-support)

Unit Tests requirements (SvtJpegxsUnitTests):

- Any CPU that supports the x86-64 and AVX2 instruction sets
- AArch64 (NEON) is community-maintained, see [AArch64 support](#aarch64-support)

### AArch64 support

The AArch64 (NEON) port was contributed by the community. It is not built or tested in CI, and
issues on AArch64 are handled on a best-effort basis. Fixes are welcome.

Supported OS versions:
