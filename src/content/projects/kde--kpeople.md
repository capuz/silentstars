---
repo: "KDE/kpeople"
name: "kpeople"
description: "A library that provides access to all contacts and the people who hold them"
readmeQualityOk: true
url: "https://github.com/KDE/kpeople"
homepage: "https://invent.kde.org/frameworks/kpeople"
language: "C++"
languages: ["C++"]
languagePcts: [92]
stars: 14
forks: 5
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 51
recentReleases: 0
createdAt: "2015-09-18T15:51:59Z"
lastCommitAt: "2026-12-31T10:25:33Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 75
undervaluedScore: 64
maintainers: ["nicolasfella", "Montel", "kossebau"]
openGraphImageUrl: "https://opengraph.githubassets.com/fa8ad4dae147ebd769f4592753beca6ef964837d54a206a8e16a4c114d7147e1/KDE/kpeople"
fundingLinks: ["GITHUB:https://github.com/KDE", "CUSTOM:https://kde.org/community/donations/"]
---

# KPeople

Provides access to all contacts and aggregates them by person.

## Introduction

KPeople offers unified access to our contacts from different sources, grouping
them by person while still exposing all the data.

Furthermore, KPeople will also provide facilities to integrate the data provided
in user interfaces by providing QML and Qt Widgets components.

The sources are plugin-based, allowing to easily extend the contacts collection.

## Usage

### Components

To use KPeople, you'll want to look for it using

```cmake
find_package(KF6People)
```

Or its qmake counterpart. Then you'll have available 3 different libraries to
depend on:

* KPeople which is the most basic one and will mainly provide PersonsModel
and PersonData. You will use them respectively in case you need information
about the full set of contacts on your system or just the one.

* KPeopleWidgets will be required in case we want to integrate it into your
QtWidgets-based application. We will mainly find the PersonDetailsView and
the MergeDialog.
