---
repo: "kitagry/pavise"
name: "pavise"
description: "DataFrame validation library using Python Protocol for structural subtyping."
readmeQualityOk: true
url: "https://github.com/kitagry/pavise"
homepage: "https://pavise.readthedocs.io/en/latest/index.html"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 5
forks: 2
openIssues: 15
closedIssues: 91
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-01-01T14:50:17Z"
lastCommitAt: "2026-12-16T15:48:01Z"
lastReleaseAt: "2026-11-07T07:45:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 87
maintainers: ["kitagry", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b6a2e28317a06f095556d0dace4e9bdd25fc2fabc55dc8d3151add30a5ae537c/kitagry/pavise"
---

Describe your columns once with <code>typing.Protocol</code>, and get static type checking and runtime validation for pandas and polars.</p>

## 🚀 Quick Start

```bash
pip install "pavise[pandas]"   # or "pavise[polars]"
```

Define a schema as a `Protocol`, validate at the boundary, and pass `DataFrame[Schema]` around with full type checking:

```python
from typing import Annotated, Literal, Protocol

import pandas as pd

from pavise.pandas import DataFrame
from pavise.validators import Range, Unique

class UserSchema(Protocol):
    user_id: Annotated[int, Unique()]
    name: str
    age: Annotated[int, Range(0, 150)]
    plan: Literal["free", "pro"]

def count_pro_users(df: DataFrame[UserSchema]) -> int:
    return int((df["plan"] == "pro").sum())

raw_df = pd.DataFrame(
    {
        "user_id": [1, 2],
        "name": ["Alice", "Bob"],
        "age": [30, 25],
        "plan": ["free", "pro"],
    }
)
users = DataFrame[UserSchema](https://github.com/kitagry/pavise/blob/HEAD/raw_df)  # validated at runtime
count_pro_users(users)  # type-checked by mypy / pyright
```

Bad data fails fast, with the rows that broke the rule:
