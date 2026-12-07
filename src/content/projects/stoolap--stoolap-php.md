---
repo: "stoolap/stoolap-php"
name: "stoolap-php"
description: "About Stoolap PHP Bindings"
readmeQualityOk: true
url: "https://github.com/stoolap/stoolap-php"
homepage: "https://stoolap.io"
language: "C"
languages: ["C", "PHP"]
languagePcts: [64, 35]
topics: ["php", "database", "driver", "sql"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-03-10T08:39:48Z"
lastCommitAt: "2026-12-07T10:32:41Z"
lastReleaseAt: "2026-11-22T21:24:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 81
undervaluedScore: 41
maintainers: ["semihalev"]
openGraphImageUrl: "https://opengraph.githubassets.com/02f68d2969c7967098329fd6a98517ee794196942684bb72b0ba0bcbd6e932ce/stoolap/stoolap-php"
---

# stoolap-php

High-performance PHP driver for [Stoolap](https://github.com/stoolap/stoolap), a modern embedded SQL database with MVCC, time-travel queries, and full ACID compliance.

Built as a native PHP extension (C) for minimal overhead.

## Installation

### Prebuilt Binaries

Download a package matching your PHP version and platform from [GitHub Releases](https://github.com/stoolap/stoolap-php/releases). Each archive contains both the PHP extension and the stoolap library.

```bash
tar xzf stoolap-v0.5.2-php8.4-linux-x86_64.tar.gz
cd stoolap-v0.5.2-php8.4-linux-x86_64

# Install the shared library
sudo cp libstoolap.so /usr/local/lib/
sudo ldconfig  # Linux only

# Install the PHP extension
sudo cp stoolap.so $(php-config --extension-dir)/
```

### Using PIE

Requires the stoolap shared library (`libstoolap.so` / `libstoolap.dylib`) installed on your system. Download it from [Stoolap releases](https://github.com/stoolap/stoolap/releases) or [build from source](https://github.com/stoolap/stoolap).

```bash
pie install stoolap/stoolap-php
```

### From Source

Requires a C compiler and the stoolap shared library.
