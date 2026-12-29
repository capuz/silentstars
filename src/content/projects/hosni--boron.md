---
repo: "hosni/boron"
name: "boron"
description: "A multi-calendar drop-in replacement for Carbon"
readmeQualityOk: true
url: "https://github.com/hosni/boron"
homepage: "https://hosni.github.io/boron/"
language: "PHP"
languages: ["PHP"]
languagePcts: [98]
topics: ["calendar", "carbon", "jalali", "laravel", "php", "verta"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-08-11T12:52:45Z"
lastCommitAt: "2026-12-29T13:40:06Z"
lastReleaseAt: "2026-12-21T11:07:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 31
maintainers: ["hosni", "raphaelstolt"]
openGraphImageUrl: "https://opengraph.githubassets.com/241ef6a1c18b56345799576125c7ed68bc78c11b105e2c821591dd2d45660e9e/hosni/boron"
---

# Boron

**Multi-calendar dates for PHP and Laravel: a drop-in Carbon replacement for
Jalali/Shamsi, Hijri, and Gregorian.**

Install once, keep the Carbon API, and convert or format at the UI boundary.
The periodic-table nod next to Carbon is only the name; see
[Why the name?](https://hosni.github.io/boron/why-the-name.html).

Boron adds a **multi-calendar system** on top of Carbon: Jalali (Shamsi /
Solar Hijri), Hijri (Islamic / Lunar) and Gregorian, freely convertible to
each other. You still get the entire Carbon feature set: diffing,
localization, `setTestNow()`, `CarbonInterface`, and the rest of the API.

The calendar engine is a PHP port of the Julian-Day-Number design of
[shahabyazdi/date-object](https://github.com/shahabyazdi/date-object). Every
calendar is also available through a second driver backed by PHP's `intl`
extension (ICU).

```php
use Boron\Carbon;

Carbon::parse('2024-03-20')->toJalali();          // 1403-01-01 (Nowruz!)
Carbon::parse('2024-03-20')->toHijri();           // 1445-09-10 (Ramadan 10)
Carbon::fromJalali(1403, 5, 19)->toDateString();  // 2024-08-09

Carbon::now()->calendarFormat('l j F Y', 'jalali', 'fa', true);
// چهارشنبه ۱ فروردین ۱۴۰۳
```
