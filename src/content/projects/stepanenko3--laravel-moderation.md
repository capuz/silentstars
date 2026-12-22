---
repo: "stepanenko3/laravel-moderation"
name: "laravel-moderation"
description: "Moderation for Laravel models"
readmeQualityOk: true
url: "https://github.com/stepanenko3/laravel-moderation"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2022-06-08T18:43:51Z"
lastCommitAt: "2026-12-22T10:37:29Z"
lastReleaseAt: "2023-02-27T08:24:49Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 37
maintainers: ["stepanenko3"]
openGraphImageUrl: "https://opengraph.githubassets.com/8ba590426da7963585a72359f1952409c187acccb7b156d1102a009be1905462/stepanenko3/laravel-moderation"
---

# Laravel Moderation

A simple content moderation system for Laravel: approve, reject or postpone resources like posts, comments
or users. Moderated models are hidden from normal queries until they are approved.

## Requirements

- PHP 8.2+
- Laravel 12 or 13

## Installation

```bash
composer require stepanenko3/laravel-moderation
```

Optionally publish the config (the defaults work without it):

```bash
php artisan vendor:publish --tag=moderation-config
```

Add the columns to the table and the trait to the model:

```php
Schema::table('posts', function (Blueprint $table) {
    $table->unsignedTinyInteger('status')->default(0); // Status::PENDING
    $table->timestamp('moderated_at')->nullable();
    // $table->foreignId('moderated_by')->nullable(); // with 'moderated_by_column' => 'moderated_by'
});
```

```php
use Stepanenko3\Moderation\Moderatable;

class Post extends Model
{
    use Moderatable;
}
```
