---
repo: "afiqiqmal/MalaysiaHoliday"
name: "MalaysiaHoliday"
description: "Get list of holiday in Malaysia's Calendar"
readmeQualityOk: true
url: "https://github.com/afiqiqmal/MalaysiaHoliday"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["scraper", "goutte", "malaysia-holiday", "composer", "packagist", "php", "hacktoberfest", "api", "laravel", "holiday"]
stars: 33
forks: 8
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2017-06-08T01:45:33Z"
lastCommitAt: "2026-12-28T16:13:36Z"
lastReleaseAt: "2019-10-02T10:01:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 86
undervaluedScore: 38
maintainers: ["afiqiqmal"]
openGraphImageUrl: "https://opengraph.githubassets.com/09697293273d5cd694489bc55dacc44db9f90a282fe9b36a2c291b1d1580465c/afiqiqmal/MalaysiaHoliday"
---

# Malaysia Holidays :airplane:
Parsing Malaysian Public Holidays

### Holidays based on country
If you want the list of holidays based on countries, you may refer here https://github.com/afiqiqmal/country-holiday

### How to Use :sparkles:

Declare
```php
$holiday = new MalaysiaHoliday;
MalaysiaHoliday::make();
app(MalaysiaHoliday::class); // if bound with laravel refer here - https://laravel.com/docs/13.x/container#contextual-binding
```

Holidays in current year

```php
$holiday = new MalaysiaHoliday; // MalaysiaHoliday::make()
$holiday->fromAllState()->get();
MalaysiaHoliday::make()->fromAllState()->get();
```

Holidays in specific years

```php
$holiday = new MalaysiaHoliday;
$holiday->fromAllState(2017)->get();
$holiday->fromAllState([2017, 2019])->get();
$holiday->fromAllState()->ofYear(2017)->get();
MalaysiaHoliday::make()->fromAllState()->ofYear(2017)->get();
```

Holidays by region

```php
$holiday = new MalaysiaHoliday;
$holiday->fromState("Selangor")->get();
$holiday->fromState(["Selangor","Malacca"])->get();
```

Holidays by region and year
