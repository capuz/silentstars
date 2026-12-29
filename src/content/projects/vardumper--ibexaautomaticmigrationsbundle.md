---
repo: "vardumper/IbexaAutomaticMigrationsBundle"
name: "IbexaAutomaticMigrationsBundle"
description: "This Bundle eliminates the need to manually create migration files for Ibexa DXP on the command line. When configurations change, it auto-generates the respective migrations. Supports kaliop, tanoconsulting and Ibexa enterprise edition migrations."
readmeQualityOk: true
url: "https://github.com/vardumper/IbexaAutomaticMigrationsBundle"
homepage: "https://github.com/vardumper/IbexaAutomaticMigrationsBundle"
language: "PHP"
languages: ["PHP"]
languagePcts: [92]
topics: ["ibexa", "ibexa-bundle", "ibexa-platform", "ibexa-platform-bundle"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 6
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2025-12-21T11:02:51Z"
lastCommitAt: "2026-12-29T10:26:23Z"
lastReleaseAt: "2026-03-06T09:28:21Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 91
undervaluedScore: 82
maintainers: ["vardumper", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9995d0e664163cccfd50c1e2d653c22670cb1eb305ccee13c9349d82a16fb574/vardumper/IbexaAutomaticMigrationsBundle"
fundingLinks: ["GITHUB:https://github.com/vardumper", "BUY_ME_A_COFFEE:https://buymeacoffee.com/vardumper", "CUSTOM:https://paypal.me/vardumper"]
---

This is a bundle for Ibexa DXP. It automatically creates migrations for content types and content type groups.
The goal is to eliminate the need to manually create migrations or test them – instead have Ibexa auto-generate them for us whenever content types change.
Migrations are created in the default locations (in `src/Migrations/Ibexa/migrations` when using ibexa/migrations or in `src/MigrationsDefinitions` when using kaliop, tanoconsulting, mrk-te open source migration bundle).

## Requirements
* Ibexa DXP >= v5.0
* A migrations [bundle](https://packagist.org/packages/mrk-te/ibexa-migration-bundle2) if using Ibexa OSS

## Features
* Automatically create migrations when changes are made in the admin panel
* Supports Ibexa DXP v5.x Headless, Experience and Commerce editions via `ibexa/migrations`
* Supports Ibexa DXP v5.x. Open Source Edition via `mrk-te/ibexa-migration-bundle2`

## Supported Types of Migrations
* Content Type Group 
* Content Type
* Language
* Object State Group 
* Object State
* Role
* Section
* URL Wildcards
* URL Manager
