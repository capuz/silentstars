---
repo: "marcomagdy/ulid"
name: "ulid"
description: "Lightweight & fast ulid implementation in C++"
readmeQualityOk: true
url: "https://github.com/marcomagdy/ulid"
language: "C++"
languages: ["C++"]
languagePcts: [86]
topics: ["cpp", "ulid", "cpp17", "ulid-cpp"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2022-09-17T00:32:52Z"
lastCommitAt: "2026-12-16T02:06:30Z"
lastReleaseAt: "2026-12-16T02:11:57Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 47
maintainers: ["claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/c8bb685e6e06ccae111c30293b0c588221f070a229bb7f1a87d1fd62f4b93904/marcomagdy/ulid"
---

# libulid

Lightweight [`ulid`](https://github.com/ulid/spec) implementation in C++ suitable for embedded environments:

1. No dynamic allocations
1. No C++ Exceptions
1. Thread-safe and lock-free: each thread has its own random number generator, so generation scales with threads
1. Faster than Rust's [`ulid`](https://crates.io/crates/ulid) crate (see [Performance](#performance))

## Installation

- Copy  `ulid.cpp` and `ulid.h` files to your project. That's it.

- You can also build it from source and install it via CMake.

```shell
$ cmake -B build -DCMAKE_BUILD_TYPE=Release
$ cmake --build build
$ cmake --install build
```

## API

No dynamic allocation:
```cpp
  char ulid_str[27]; // 26 characters + null terminator
  ulid::generate(ulid_str);
  printf("%s\n", ulid_str); // ulid_str is null-terminated
```

Simple API:
```cpp
  std::string unique = ulid::generate().str();
```

Decode a ULID string back to bytes:
```cpp
  const char some_ulid[] = "01GF428XRREWQWJHXRRGNN99NV";
  std::optional<ulid::ulid_t> bits = ulid::from_str(some_ulid); // std::nullopt if invalid
```
