---
repo: "BJNSTNKVC/laravel-mail-components"
name: "laravel-mail-components"
description: "A collection of pre-made simple Laravel Blade mail components."
readmeQualityOk: true
url: "https://github.com/BJNSTNKVC/laravel-mail-components"
language: "PHP"
languages: ["PHP"]
languagePcts: [91]
topics: ["laravel"]
stars: 5
forks: 1
openIssues: 2
closedIssues: 40
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2022-10-01T22:09:42Z"
lastCommitAt: "2026-12-12T18:54:43Z"
lastReleaseAt: "2024-11-25T19:55:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 71
maintainers: ["BJNSTNKVC"]
openGraphImageUrl: "https://opengraph.githubassets.com/3120199b3199a6d649fa0a9e57ba56d56838a06e4f1d1c6311263ac142a44850/BJNSTNKVC/laravel-mail-components"
---

# Laravel Mail Components

Blade components for Laravel emails that look the same in every inbox, from Gmail and Apple Mail to classic Outlook.
They carry their styles inline, follow your brand from one theme, turn dark with the reader, and send a plain-text
version along with every email.

    <source
        media="(prefers-color-scheme: dark)"
        srcset="docs/images/dark.png"
    >
    <img
        src="https://raw.githubusercontent.com/BJNSTNKVC/laravel-mail-components/HEAD/docs/images/light.png"
        alt="An email with a header, a table of items, a button, small print and a footer"
    >

## Requirements

- PHP 8.3 or later
- Laravel 12 or 13

## Quick start

Install the package:

```bash
composer require bjnstnkvc/mail-components
```

Make Laravel's markdown emails and notifications match the components:

```bash
php artisan mail-components:install
```

Create a Mailable with a view of its own:

```bash
php artisan make:mail OrderShipped --view=mail.order-shipped
```

Write the email in `resources/views/mail/order-shipped.blade.php`:
