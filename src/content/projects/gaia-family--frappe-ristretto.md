---
repo: "gaia-family/frappe_ristretto"
name: "frappe_ristretto"
description: "Typed helpers for Frappe: load and create documents as their own controller classes, export field types and Select Enums into controllers, lint with Semgrep rules, and send emails logged as Communications."
readmeQualityOk: true
url: "https://github.com/gaia-family/frappe_ristretto"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["erpnext", "frappe", "frappe-app", "frappe-framework", "mypy", "python", "semgrep", "typing"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-11-20T12:57:34Z"
lastCommitAt: "2026-12-16T16:45:53Z"
lastReleaseAt: "2026-12-15T12:00:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 46
maintainers: ["ser60", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/711fd592cf43952d36bd385d3e73cde7009cd35ca41d90404040cbd40beda1fa/gaia-family/frappe_ristretto"
---

# Ristretto

Typed helpers for [Frappe](https://frappeframework.com) apps. Load, create and query documents as their own controller classes, so type checkers and editors know each field's type:

```python
def days_until(day: datetime.date) -> int: ...

# With Frappe, the document is untyped, so nothing checks its fields.
note = frappe.get_doc("Note", "NOTE-0001")
days_until(note.title)  # fails only when it runs

# With Ristretto, it's a Note, whose fields the type exporter declares.
note = ristretto.get_doc(Note, "NOTE-0001")
days_until(note.title)  # mypy: Argument 1 to "days_until" has incompatible type "str"; expected "date"
```

It also has:

- a type exporter, which writes the field types into each DocType's controller when you save the DocType;
- `sendmail`, which records every email it sends as a Communication;
- Semgrep rules that flag untyped document loaders and a few risky Frappe calls.

Tested with the first and latest releases of Frappe 15 (v15.0.0 and v15.128.0, on Python 3.11) and Frappe 16 (v16.0.0 and v16.61.0, on Python 3.14), on MariaDB. The latest release of each is also tested on Postgres. MIT licensed.

Ristretto was called frappe_espresso until 0.3.0.
