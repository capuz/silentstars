---
repo: "opentrackplan/opentp-cli"
name: "opentp-cli"
description: "CLI and Toolings for OpenTrackPlan"
readmeQualityOk: true
url: "https://github.com/opentrackplan/opentp-cli"
homepage: "https://opentp.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [85]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2023-08-05T11:39:46Z"
lastCommitAt: "2026-12-17T10:18:34Z"
lastReleaseAt: "2026-12-09T15:02:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 64
undervaluedScore: 74
maintainers: ["drachich", "Intr0vert"]
openGraphImageUrl: "https://opengraph.githubassets.com/328a94674e6d798f1c9c6ea9c702f6813dbeaab94da8f68091eb22ba98a49225/opentrackplan/opentp-cli"
---

# OpenTrackPlan

**Open standard for describing tracking plans.** Schema-first analytics event specifications.

## The Problem

Analytics tracking is broken:

1. **Analysts** describe events in Google Docs, Notion, or Confluence
2. **Developers** implement what they *think* was meant
3. **QA** checks manually, missing edge cases
4. **Data** in analytics diverges from specs
5. **Nobody knows** which events are active, deprecated, or broken

## The Solution

**Schema-first tracking plans.** Define your events in YAML, validate automatically.

```yaml
# events/auth/login_click.yaml
opentp: 2026-09

event:
  key: auth::login_click

  taxonomy:
    action: User clicks the login button

  payload:
    schema:
      event_name:
        value: login_click
      auth_method:
        required: true
```

`auth_method` comes from the plan's field catalog (`type: string`, `enum: [email, google, github]`), so the event only says what it adds. A misspelled field is an error, two events that cannot be told apart are reported, and `opentp generate` exports the effective payload of every event per target.
