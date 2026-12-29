---
repo: "brandeis-consulting/abapgit-installation-kit"
name: "abapgit-installation-kit"
description: "Installs, repairs and uninstalls sets of abapGit repositories; deployment descriptor contract for Fiori apps and application jobs"
readmeQualityOk: true
url: "https://github.com/brandeis-consulting/abapgit-installation-kit"
language: "ABAP"
languages: ["ABAP"]
languagePcts: [91]
stars: 5
forks: 0
openIssues: 0
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-11-30T07:04:05Z"
lastCommitAt: "2026-12-29T21:45:34Z"
lastReleaseAt: "2026-12-29T22:54:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 61
maintainers: ["marcelhermanns-create"]
openGraphImageUrl: "https://opengraph.githubassets.com/761820cf6950712c4b8b9aa8cf62f376a5a65e8b575e39b4dd656036d8903901/brandeis-consulting/abapgit-installation-kit"
---

# abapGit Installation Kit

**Install a project that consists of one or more abapGit repositories into an ABAP development system in one run –
update, repair or remove it again – with a test run first and the changes to the project's objects recorded in your
transport request.**

Beta: feedback and bug reports are welcome as
[GitHub issues](https://github.com/brandeis-consulting/abapgit-installation-kit/issues). Not affiliated with or
endorsed by SAP SE or the abapGit project.

## Quickstart: install a project

Requirements:

- an on-premise or private cloud ABAP development or sandbox system with the
  [abapGit developer version](https://github.com/brandeis-consulting/abapgit-installation-kit/blob/HEAD/docs/abapgit-developer-version.md) (`ZABAPGIT`, not only `ZABAPGIT_STANDALONE`);
- a project whose source you trust and that ships an **installation descriptor** – a JSON file that names its
  repositories, packages and apps – e.g. the
  [ABAP Processing Center](https://github.com/brandeis-consulting/abap-prc). The repository that holds this file is
  the **entry repository**.
