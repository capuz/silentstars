---
repo: "martian56/raven-validate"
name: "raven-validate"
description: "Field validation for Raven that collects every error. No dependencies."
readmeQualityOk: true
url: "https://github.com/martian56/raven-validate"
homepage: "https://raven.ufazien.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["raven", "validation", "validator", "library", "raven-language"]
stars: 13
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-11T13:21:01Z"
lastCommitAt: "2026-12-15T23:40:45Z"
lastReleaseAt: "2026-06-11T14:54:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 24
maintainers: ["martian56"]
openGraphImageUrl: "https://opengraph.githubassets.com/e1a54d6394ad5db42b0d6c2bcf99b06ad48426bab74f8fde2b75c614b070c20f/martian56/raven-validate"
---

# raven-validate

Field validation that collects every problem instead of stopping at the first.
You make a `Validator`, run your checks against it, then ask whether it passed.
No dependencies.

## Install

```toml
[dependencies]
"github.com/martian56/raven-validate" = "v0.7.0"
```

## Usage

```rust
from "github.com/martian56/raven-validate" import Validator

fun check_signup(name: str, email: str, age: int) -> bool {
    let v = Validator.new()
    v.required("name", name)
    v.min_len("name", name, 2)
    v.email("email", email)
    v.in_range("age", age, 13, 120)

    if v.is_valid() {
        return true
    }
    // v.errors() is a list of readable messages to show the user
    return false
}
```

The rule methods also return the validator, so chaining works if you'd rather
write it that way:

```rust
let v = Validator.new().required("name", name).email("email", email)
```
