---
repo: "jawira/sanitizer"
name: "sanitizer"
description: "Sanitize your objects with attributes"
readmeQualityOk: true
url: "https://github.com/jawira/sanitizer"
homepage: "https://jawira.github.io/sanitizer/"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["attributes", "php", "sanitization"]
stars: 9
forks: 1
openIssues: 4
closedIssues: 8
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2023-06-30T07:06:43Z"
lastCommitAt: "2026-12-13T18:14:30Z"
lastReleaseAt: "2026-12-12T16:14:01Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 93
undervaluedScore: 63
maintainers: ["jawira", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a6bc6d165ee5812b350f8c04f4350b12876524e664a4a78b2c84ab315611b11a/jawira/sanitizer"
---

# 😷 jawira/sanitizer

**Sanitize your objects with attributes.**

This library is useful in two cases:

1. **User input** (web forms), to fix harmless issues before validation, like
   trailing whitespace or letter case in an email. Users are not bothered with
   errors for trivial mistakes.
2. **Automated imports** (APIs, CSV files, database synchronization), where
   nobody is there to fix invalid values and a single malformed value could
   stop the whole execution. Sanitizers fix many of these values automatically,
   so the process keeps running.

## Usage

Add sanitizer attributes to your class:

```php
use Jawira\Sanitizer\Attribute as Filter;

class Customer {
    #[Filter\Trim]
    #[Filter\Title]
    public string $name;

    #[Filter\Trim]
    #[Filter\Lowercase]
    public string $email;

    #[Filter\Digits]
    public string $phone;

    #[Filter\AtLeast(0)]
    #[Filter\AtMost(120)]
    public int $age;

    #[Filter\Trim]
    #[Filter\EmptyStringToNull]
    public ?string $company;
}
```

Call `Sanitizer::sanitize` method to apply sanitizers:
