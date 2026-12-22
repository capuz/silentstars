---
repo: "stepanenko3/nova-filemanager"
name: "nova-filemanager"
description: "Laravel Nova Filemanager tool"
readmeQualityOk: true
url: "https://github.com/stepanenko3/nova-filemanager"
language: "PHP"
languages: ["PHP", "Vue"]
languagePcts: [65, 26]
stars: 16
forks: 7
openIssues: 2
closedIssues: 7
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2022-04-29T19:33:32Z"
lastCommitAt: "2026-12-22T10:36:47Z"
lastReleaseAt: "2024-03-26T12:39:02Z"
status: "thriving"
tags: []
healthScore: 91
undervaluedScore: 39
maintainers: ["stepanenko3"]
openGraphImageUrl: "https://opengraph.githubassets.com/f3fdcbb46051a1d50ba2425d7fdc376460d6cf6a5f13542b1c4fc67d768c450a/stepanenko3/nova-filemanager"
---

# File manager tool for Laravel Nova

A File manager Tool and Field for Laravel Nova

## Requirements

- `php: ^8.2`
- `laravel/framework: ^12.0|^13.0`
- `laravel/nova: ^5.0`
- `ext-zip` to unzip archives, `ext-gd` for image sizes (both optional)

## Installation

```bash
composer require stepanenko3/nova-filemanager

# optional: publish the config (disks, filters, upload, update checker)
php artisan vendor:publish --tag=nova-file-manager-config
```

The disks you can browse are the ones listed in `available_disks` that also exist in `config/filesystems.php`
(`default_disk` / `NOVA_FILE_MANAGER_DISK` is opened first, `public` by default).

## The tool

Register it in `app/Providers/NovaServiceProvider.php`:

```php
use Stepanenko3\NovaFileManager\FileManagerTool;

public function tools(): array
{
    return [
        FileManagerTool::make()
            ->canSee(fn ($request) => $request->user()->isAdmin())
            // every action can be hidden (show...) and/or forbidden (can...):
            ->canDeleteFile(fn ($request) => $request->user()->isAdmin())
            ->showUnzipFile(fn ($request) => false),
    ];
}
```
