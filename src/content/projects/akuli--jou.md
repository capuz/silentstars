---
repo: "Akuli/jou"
name: "jou"
description: "Programming language that looks like Python but behaves like C"
readmeQualityOk: true
url: "https://github.com/Akuli/jou"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["beginner-friendly", "c", "language", "low-level", "low-level-programming", "python", "compiler", "llvm", "programming-language"]
stars: 26
forks: 8
openIssues: 79
closedIssues: 489
watchers: 2
contributors: 7
recentReleases: 0
createdAt: "2022-12-28T23:49:04Z"
lastCommitAt: "2026-12-19T16:44:22Z"
lastReleaseAt: "2023-01-31T00:20:19Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 96
undervaluedScore: 62
maintainers: ["Akuli", "PusparghyaX"]
openGraphImageUrl: "https://opengraph.githubassets.com/eb73939a55b394c11a05b0d44c25a77fc13f745019fdbc0080a2905489f59c8d/Akuli/jou"
---

# Jou programming language

Jou is a programming language that **looks like Python but behaves like C**.
For example:

```python
import "stdlib/io.jou"

def main() -> int:
    printf("Hello World\n")

    # Print numbers 0 to 9
    for i = 0; i < 10; i++:
        printf("%d\n", i)

    return 0
```

Jou has classes. They can have methods, but otherwise they are very much like structs in C.
There is no inheritance or other fancy features (see [design goals and non-goals](#design-goals-and-non-goals) below).

```python
import "stdlib/io.jou"

class Greeting:
    target: byte*

    def show(self) -> None:
        printf("Hello %s\n", self.target)

def main() -> int:
    g = Greeting{target="World"}
    g.show()    # Output: Hello World
    return 0
```

However, classes can be generic (with some limitations),
so it is possible to implement reusable data structures in Jou.
Here is an array that grows dynamically as items are appended to it:
