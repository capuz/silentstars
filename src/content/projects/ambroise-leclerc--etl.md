---
repo: "ambroise-leclerc/ETL"
name: "ETL"
description: "C++23 Embedded Template Library for AVR 8-bit microcontrollers."
readmeQualityOk: true
url: "https://github.com/ambroise-leclerc/ETL"
language: "C++"
languages: ["C++"]
languagePcts: [100]
stars: 74
forks: 9
openIssues: 10
closedIssues: 84
watchers: 10
contributors: 4
recentReleases: 0
createdAt: "2014-03-05T11:17:10Z"
lastCommitAt: "2026-12-08T13:42:34Z"
lastReleaseAt: "2015-07-12T16:36:10Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 97
undervaluedScore: 48
maintainers: ["ambroise-leclerc"]
openGraphImageUrl: "https://opengraph.githubassets.com/ccdac58cf27d620bf830822745323351c37aff02c5602c8c46c7a3d1532ca2f4/ambroise-leclerc/ETL"
---

ETL
===

*C++23 Embedded Template Library for AVR 8-bit microcontrollers.*

**ETL** is a header only template library geared towards the size and performance constraints of embedded applications.
Its main objective is to take advantage of the efficiency of generic programming and to produce the fastest possible binaries.

**ETL** provides compile-time abstractions whose strongly typed definitions can leverage high-level information and relations about the mcu's peripherals.

For example, type information about the PORT to which belongs a given PIN makes compile-time optimization of PORT manipulation possible.

```C++
template <typename PinRed, typename PinGreen, typename PinBlue>
class RGBLed {
  enum class bitColor : uint8_t { Red=1<<0, Green=1<<1, Blue=1<<2 };
public:
  void SetColor(uint8_t color) const {
     if (color & bitColor::Red) pinRed::Set(); else pinRed::Clear();
     if (color & bitColor::Green) pinGreen::Set(); else pinGreen::Clear();
     if (color & bitColor::Blue) pinBlue::Set(); else pinBlue::Clear();
    }    
};
```
If we create an RGBLed object connected to pins D7, B0 and B1 and call SetColor :
