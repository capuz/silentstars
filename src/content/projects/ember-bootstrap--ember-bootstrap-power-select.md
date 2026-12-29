---
repo: "ember-bootstrap/ember-bootstrap-power-select"
name: "ember-bootstrap-power-select"
description: "Integrate ember-power-select into your ember-bootstrap forms"
readmeQualityOk: true
url: "https://github.com/ember-bootstrap/ember-bootstrap-power-select"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [79]
topics: ["ember", "ember-addon", "ember-bootstrap", "ember-power-select", "hacktoberfest"]
stars: 39
forks: 14
openIssues: 1
closedIssues: 39
watchers: 1
contributors: 13
recentReleases: 0
createdAt: "2017-04-20T23:23:13Z"
lastCommitAt: "2026-12-29T17:42:06Z"
lastReleaseAt: "2026-09-26T10:32:54Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 96
undervaluedScore: 60
maintainers: ["renovate[bot]", "jelhan", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/a320870218ba16035d1993c6afa29e73214073b0424c2bfc9ee8dfe2e6451a18/ember-bootstrap/ember-bootstrap-power-select"
---

# ember-bootstrap-power-select

Integrate [Ember Power Select](http://www.ember-power-select.com/) into your [Ember Bootstrap](https://www.ember-bootstrap.com)
forms.

## Compatibility

- Ember Power Select v8.11 or above
- Ember Bootstrap v5 or above
- Ember.js v4.12 or above
- Ember CLI v4.12 or above
- Embroider or ember-auto-import v2

## Installation

1. Install Ember Power Select and configure it to use the Bootstrap theme.

   Please see [Ember Power Select documentation](https://ember-power-select.com/docs/installation)
   for details.

2. Install Ember Bootstrap Power Select

   ```bash
   ember install ember-bootstrap-power-select
   ```

## Usage

This addon provides the control components `PowerSelectControl` and `PowerSelectMultipleControl` to be used as
`@controlComponent` in a `<BsForm>`. Use the `@options` argument to set the available options.

```gjs
import { PowerSelectControl } from "ember-bootstrap-power-select";

<template>
  <BsForm @model={{yourModel}} as |form|>
    <form.element
      @controlComponent={{PowerSelectControl}}
      @property="foo"
      @label="Choose"
      @options={{options}}
    />
  </BsForm>
</template>
```
