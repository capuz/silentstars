---
repo: "ClearPlume/jimmer-dto"
name: "jimmer-dto"
description: "Language support for Jimmer's DTO language"
readmeQualityOk: true
url: "https://github.com/ClearPlume/jimmer-dto"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [97]
stars: 35
forks: 1
openIssues: 6
closedIssues: 61
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2023-08-29T03:32:42Z"
lastCommitAt: "2026-12-23T10:40:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 33
maintainers: ["ClearPlume"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ad8ff7a559a7175a2d0f2f7dac5a2876281b18f82a0c1b433890672de9f70b1/ClearPlume/jimmer-dto"
---

# JimmerDTO

[Install from JetBrains Marketplace](https://plugins.jetbrains.com/plugin/22618) · [DTO language reference](https://babyfish-ct.github.io/jimmer-doc/docs/object/view/dto-language/)

JimmerDTO brings the [Jimmer](https://github.com/babyfish-ct/jimmer) DTO language into IntelliJ IDEA. It connects the names you write in `.dto` files to the Java and Kotlin declarations behind them.

Jimmer generates data transfer objects (DTOs) from these files. A view describes what to read, an input describes what to write, and a specification describes how to filter a query.

Consider a book and the store that sells it. Both entities have a property called `name`.

```text
export example.Book

BookView {
    name
    store {
        name
    }
}
```

The outer `name` belongs to `Book`. The inner one belongs to `BookStore`, the type of `Book.store`.

Follow the inner `name` to its Kotlin declaration and back to its usages in the DTO. Rename `BookStore.name` to `displayName`. Only the inner reference changes.

Follow the reference again. Undo the rename. Follow it once more.
