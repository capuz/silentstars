---
repo: "MGeurts/genealogy"
name: "genealogy"
description: "Genealogy is a free and open-source family tree PHP application to record family members and their relationships, build with LARAVEL 13."
readmeQualityOk: true
url: "https://github.com/MGeurts/genealogy"
homepage: "https://genealogy.kreaweb.be/"
language: "PHP"
languages: ["PHP", "Blade"]
languagePcts: [77, 22]
topics: ["tabler-icons", "tailwindcss", "jetstream", "livewire", "family-tree", "genealogy", "common-table-expression", "ancestry", "lineage", "parentage"]
stars: 381
forks: 120
openIssues: 0
closedIssues: 35
watchers: 6
contributors: 16
recentReleases: 0
createdAt: "2024-01-17T21:13:35Z"
lastCommitAt: "2026-12-29T08:09:02Z"
lastReleaseAt: "2024-04-27T21:07:23Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 95
undervaluedScore: 34
maintainers: ["MGeurts", "Jai2501", "DonFruendo"]
openGraphImageUrl: "https://opengraph.githubassets.com/2201edce7491712adf13505dc5807786d18a5f8387d4dce76f42dd0f4a295972/MGeurts/genealogy"
fundingLinks: ["CUSTOM:https://www.paypal.me/MGeurtsKREAWEB", "CUSTOM:https://buymeacoffee.com/MGeurts"]
discussionCount: 9
---

> **Caution**
>
> **A request to security researchers**
>
> Please refrain from submitting AI-generated security advisories for this project.
>
> Genealogy is a non-commercial hobby project I created to explore how to work with tree structures recursively in Laravel.
>
> Thank you for your understanding.

# Genealogy

## About this project

This <b>TallStack</b> application is built using:

### Logic concept

1. A person can have 1 biological father (1 person, based on <b>father_id</b>)
2. A person can have 1 biological mother (1 person, based on <b>mother_id</b>)
3. A person can have 1 set of parents, biological or not (1 couple of 2 people, based on <b>parents_id</b>)

4. A person can have 0 to many biological children (n people, based on father_id/mother_id)
5. A couple can have 0 to many (plus) children (based on <b>parents_id as a couple</b> or <b>father_id/mother_id individually</b>)

6. A person can have 0 to many partners (n people), being part of 0 to many couples (opposite or same biological sex)
7. A person can be part of a couple with the same partner multiple times (remarriage or reunite)
