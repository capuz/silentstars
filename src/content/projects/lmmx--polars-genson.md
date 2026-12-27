---
repo: "lmmx/polars-genson"
name: "polars-genson"
description: "A Polars plugin for JSON schema inference from string columns using genson-rs."
readmeQualityOk: true
url: "https://github.com/lmmx/polars-genson"
homepage: "https://lmmx.github.io/polars-genson/"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [73, 24]
topics: ["genson", "json-schema", "polars-dataframe", "polars-extensions", "schema-inference"]
stars: 16
forks: 1
openIssues: 23
closedIssues: 50
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-08-17T22:43:15Z"
lastCommitAt: "2026-12-27T09:36:31Z"
lastReleaseAt: "2025-09-06T14:14:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 88
undervaluedScore: 66
maintainers: ["lmmx", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc8a2eff8f35badfe35f85ad5ca5e068267ea806531dfc91cb6bb0c11464b564/lmmx/polars-genson"
---

# Polars Genson

Fast JSON schema inference with support for Polars DataFrames.

## Project Structure

This workspace contains multiple interconnected crates, most people will probably want the Python
package:

### Python Package
- **[polars-genson-py/](https://github.com/lmmx/polars-genson/blob/master/polars-genson-py)** - Python bindings and Polars plugin

#### Quick Start

```bash
pip install polars-genson[polars]
```

```python
import polars as pl
import polars_genson

df = pl.DataFrame({
    "json_data": [
        '{"name": "Alice", "age": 30, "scores": [95, 87]}',
        '{"name": "Bob", "age": 25, "city": "NYC", "active": true}'
    ]
})

json_schema = df.genson.infer_json_schema("json_data")
polars_schema = df.genson.infer_polars_schema("json_data")
```

### Rust Libraries

- **[genson-core/](https://github.com/lmmx/polars-genson/blob/master/genson-core)** - Core JSON schema inference library
- **[polars-jsonschema-bridge/](https://github.com/lmmx/polars-genson/blob/master/polars-jsonschema-bridge)** - JSON Schema ↔ Polars type conversion
- **[genson-cli/](https://github.com/lmmx/polars-genson/blob/master/genson-cli)** - Command-line schema inference tool
