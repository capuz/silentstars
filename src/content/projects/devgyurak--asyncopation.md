---
repo: "devgyurak/asyncopation"
name: "asyncopation"
description: "⚡ Django's async ORM still runs your queries one by one in a thread. This one doesn't. Truly async QuerySets, relations & transactions on native drivers (psycopg 3, asyncmy): same models, no sync_to_async, real asyncio.gather() concurrency. PostgreSQL · MySQL · MariaDB"
readmeQualityOk: true
url: "https://github.com/devgyurak/asyncopation"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["asgi", "async", "async-orm", "async-python", "asyncio", "asyncmy", "connection-pool", "database", "django", "django-ninja"]
stars: 6
forks: 0
openIssues: 7
closedIssues: 58
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-11-24T02:58:45Z"
lastCommitAt: "2026-12-26T19:45:09Z"
lastReleaseAt: "2026-12-26T13:06:46Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 58
maintainers: ["devgyurak"]
openGraphImageUrl: "https://opengraph.githubassets.com/d03ba0f39e944bc4436dd4026677d99edb798636760a04b909be99eb3232be0f/devgyurak/asyncopation"
---

**Truly asynchronous execution for the Django ORM**

[Quick start](#quick-start) · [Guide](#guide) · [Moving from Django's async ORM](https://github.com/devgyurak/asyncopation/blob/HEAD/docs/guide/migration.md) · [API reference](https://github.com/devgyurak/asyncopation/blob/HEAD/docs/guide/reference.md) · [Korean](https://github.com/devgyurak/asyncopation/blob/HEAD/README-KO.md)

Django still builds the SQL. Asyncopation runs it on native async drivers (psycopg 3 for PostgreSQL, asyncmy for MySQL
and MariaDB) instead of a thread with `sync_to_async`.

```python
books = await Book.aobjects.filter(published=True).alist()  # native async I/O
await books[0].afetch("author")  # loads the authors of all these books in one query
```

> **Warning**
>
> **Status: alpha.** Reading, relations, writing, deleting and transactions work and are tested against
> Django's own results on PostgreSQL, MySQL and MariaDB. The API may still change. See the [known limitations](https://github.com/devgyurak/asyncopation/blob/HEAD/docs/guide/migration.md#known-limitations)
> and the [plan](https://github.com/devgyurak/asyncopation/blob/HEAD/docs/design/plan.md).
