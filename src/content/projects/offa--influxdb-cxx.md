---
repo: "offa/influxdb-cxx"
name: "influxdb-cxx"
description: "InfluxDB C++ client library."
readmeQualityOk: true
url: "https://github.com/offa/influxdb-cxx"
language: "C++"
languages: ["C++"]
languagePcts: [94]
topics: ["influxdb", "cpp", "influxdb-cxx", "influxdb-client", "cpp20"]
stars: 147
forks: 54
openIssues: 10
closedIssues: 198
watchers: 4
contributors: 14
recentReleases: 0
createdAt: "2020-09-08T15:28:54Z"
lastCommitAt: "2026-12-10T18:47:00Z"
lastReleaseAt: "2023-03-07T16:52:16Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 94
undervaluedScore: 43
maintainers: ["offa", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/cf454965d2bafb8fe0743ecb4b8235031a4e8c3da141313ed63b8327b8722046/offa/influxdb-cxx"
discussionCount: 7
---

# influxdb-cxx

InfluxDB C++ client library
 - Batch write
 - Data exploration
 - Supported transports
   - HTTP/HTTPS
   - UDP
   - Unix datagram socket
   - TCP

*Fork of the unmaintained [awegrzyn/influxdb-cxx](https://github.com/awegrzyn/influxdb-cxx) project.*

## Installation

### Build requirements
 - CMake 3.16+
 - C++20 compiler

### Dependencies
 - [**cpr**](https://github.com/libcpr/cpr)<sup>i)</sup>
 - [**nlohmann json**](https://github.com/nlohmann/json)
 - [**Asio**](https://think-async.com/Asio/) *(Build only)*

### Generic
 ```bash
mkdir build && cd build
cmake ..
sudo make install
 ```

## Quick start

### Include in CMake project

The InfluxDB library is exported as target `InfluxData::InfluxDB`.

```cmake
project(example)

find_package(InfluxDB)

add_executable(example-influx main.cpp)
target_link_libraries(example-influx PRIVATE InfluxData::InfluxDB)
```

This target is also provided when the project is included as a subdirectory.

```cmake
project(example)
add_subdirectory(influxdb-cxx)
add_executable(example-influx main.cpp)
target_link_libraries(example-influx PRIVATE InfluxData::InfluxDB)
```
