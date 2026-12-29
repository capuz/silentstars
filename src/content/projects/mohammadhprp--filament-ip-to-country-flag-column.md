---
repo: "mohammadhprp/filament-ip-to-country-flag-column"
name: "filament-ip-to-country-flag-column"
description: "Display country flag from IP address in your Filament tables"
readmeQualityOk: true
url: "https://github.com/mohammadhprp/filament-ip-to-country-flag-column"
homepage: "https://filamentphp.com/plugins/mohammadhprp-ip-to-country-flag"
language: "PHP"
languages: ["PHP", "Blade"]
languagePcts: [49, 39]
topics: ["filament", "plugin"]
stars: 24
forks: 6
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 1
recentReleases: 3
createdAt: "2023-07-24T16:24:39Z"
lastCommitAt: "2026-12-29T13:42:21Z"
lastReleaseAt: "2026-12-29T13:43:31Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 56
maintainers: ["mohammadhprp", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/670255656/1f2baa74-97ac-4303-8f7a-fadaab72e90a"
---

# IP to country flag Column for Filament 🚩

## Installation

Requires Filament 5, Livewire 4.4.14 or newer in the 4.x series, and PHP 8.2 or newer.

```bash
composer require mohammadhprp/filament-ip-to-country-flag-column
```

## Usage

```php
use Mohammadhprp\IPToCountryFlagColumn\Columns\IPToCountryFlagColumn;

IPToCountryFlagColumn::make('client_ip');
```

### Options

- `flagPosition('left')` - flag position, `right` (default) or `left`.
- `location(position: 'above', separator: '-')` - location position, `below` (default) or `above`, and separator (default `,`).
- `hideIP()`, `hideFlag()`, `hideLocation()`, `hideCountry()`, `hideCity()`.
- `locationResolver(fn (string $ip): array => [...])` - use another provider, add caching, or point at a self-hosted service. The package never caches lookups itself.
- `whenVisible()` - resolve a cell only once it scrolls into view.
- `loadingState('Locating…')` and `errorState('Unavailable')` - what a cell shows while loading and when a lookup fails (they accept a string, an `Htmlable`, or a closure). Failed cells are clickable to retry; disable with `retryable(false)`.
