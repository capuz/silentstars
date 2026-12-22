---
repo: "OraMUC/table-api-generator"
name: "table-api-generator"
description: "Oracle Table API Generator"
readmeQualityOk: true
url: "https://github.com/OraMUC/table-api-generator"
language: "PLSQL"
languages: ["PLSQL"]
languagePcts: [100]
topics: ["table", "api-generator", "ddl", "sql-developer", "oracle"]
stars: 47
forks: 18
openIssues: 8
closedIssues: 28
watchers: 19
contributors: 3
recentReleases: 0
createdAt: "2016-06-18T13:30:23Z"
lastCommitAt: "2026-12-22T20:21:29Z"
lastReleaseAt: "2023-08-15T18:20:36Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 96
undervaluedScore: 29
maintainers: ["ogobrecht"]
openGraphImageUrl: "https://opengraph.githubassets.com/9fa847d4e003354cf025e3266f065cdef0d774f3c18329d335c5670917cedbfa/OraMUC/table-api-generator"
---

Oracle PL/SQL Table API Generator
=================================

- [Package om_tapigen](#package-om_tapigen)
- [Procedure compile_api](#procedure-compile_api)
- [Function compile_api_and_get_code](#function-compile_api_and_get_code)
- [Function get_code](#function-get_code)
- [Function view_existing_apis](#function-view_existing_apis)
- [Function view_naming_conflicts](#function-view_naming_conflicts)

## Package om_tapigen

_This table API generator needs an Oracle DB version 12.1 or higher and can be
integrated in the Oracle SQL-Developer with an additional wrapper package
for the [SQL Developer extension oddgen](https://www.oddgen.org/)._

The effort of generated API's is to reduce your PL/SQL code by calling standard
procedures and functions for usual DML operations on tables. So the generated
table APIs work as a logical layer between your business logic and the data. And
by the way this logical layer enables you to easily separate the data schema and
the UI schema for your applications to improve security by granting only execute
rights on table APIs to the application schema.
