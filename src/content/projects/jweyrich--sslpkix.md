---
repo: "jweyrich/sslpkix"
name: "sslpkix"
description: "🔑🔒 A dead simple to use C++ wrapper for handling digital certificates using OpenSSL."
readmeQualityOk: true
url: "https://github.com/jweyrich/sslpkix"
language: "C++"
languages: ["C++"]
languagePcts: [94]
topics: ["certificates", "handling-digital-certificates", "x509", "certificate-authority", "certificate-request", "certificate-signing-request", "certificate-generation", "openssl", "c-plus-plus", "library"]
stars: 13
forks: 2
openIssues: 0
closedIssues: 2
watchers: 3
contributors: 2
recentReleases: 2
createdAt: "2010-11-23T12:20:03Z"
lastCommitAt: "2026-12-18T05:41:31Z"
lastReleaseAt: "2026-12-18T05:46:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 74
maintainers: ["jweyrich"]
openGraphImageUrl: "https://opengraph.githubassets.com/f28c89be77564b8be769a44ffaca7ae760d182482e83fec7b71f32fc8ebf3991/jweyrich/sslpkix"
---

# sslpkix

A dead simple to use C++ wrapper for handling digital certificates using OpenSSL.

# Dependencies

OpenSSL 3.0.0 or newer.

# How to build

Configure and build everything (library + tests):

```bash
# Configure it (will automatically download Catch2).
# The default build type is RelWithDebInfo.
cmake -B build -S .
# Alternatively, configure it for debugging
cmake -B build -S . -DCMAKE_BUILD_TYPE=Debug
# Or for debugging with AddressSanitizer (GCC or Clang only).
# Do not install this build: the library then needs the ASan runtime.
cmake -B build -S . -DCMAKE_BUILD_TYPE=Debug -DSSLPKIX_ENABLE_ASAN=ON
# Or build only the library, without downloading Catch2
cmake -B build -S . -DSSLPKIX_BUILD_TESTS=OFF

# Build library and tests
cmake --build build
```

Run all tests or use CTest to run individual test cases:

```bash
# Run all tests
cmake --build build --target test-run

# Or use CTest to run individual test cases
cd build && ctest --verbose
```

Run the formatting and static analysis checks that CI runs. They need [cppcheck](https://cppcheck.sourceforge.io/), and clang-format 18.1.8 or [uv](https://docs.astral.sh/uv/) or [pipx](https://pipx.pypa.io/) to run it:
