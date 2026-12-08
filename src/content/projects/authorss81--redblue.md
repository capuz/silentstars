---
repo: "authorss81/redblue"
name: "redblue"
description: "Redblue: a programming language as readable as plain English - tree-walking interpreter, bytecode VM, built-in testing"
readmeQualityOk: true
url: "https://github.com/authorss81/redblue"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["bytecode-vm", "interpreter", "programming-language", "rust", "tree-walking-interpreter"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-03-22T15:09:20Z"
lastCommitAt: "2026-12-08T12:55:28Z"
lastReleaseAt: "2026-12-05T04:19:01Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 63
maintainers: ["SouvikSarkar011008"]
openGraphImageUrl: "https://opengraph.githubassets.com/1a6cb18f9365d34d1f23006de7185f6e566b8067304231178e50f5ac0ed47558/authorss81/redblue"
---

# Redblue

**Redblue** is a programming language designed to be as readable as plain English. Write code that reads like natural sentences while maintaining the power of modern programming languages.

```redblue
try
    say 1 / 0
catch
    say "recovered"
end

test "division by zero is caught, not fatal"
    set caught to no
    try
        say 1 / 0
    catch
        set caught to yes
    end
    expect caught to be yes
end
```

Errors are values you catch. Tests live beside the code and must assert something that can fail. That is the whole philosophy in fifteen lines.

## What it can do

**Readable control flow.** No braces, no semicolons — blocks close with `end`:

```redblue
set total to 0
for each n in [1, 2, 3]
    if n is 2 then
        skip
    end
    set total to total + n
end
say total
```

**Errors that don't lie.** Every error carries a source span, failures are catchable, and a bare `catch` runs even with no name binding:

```redblue
set empty to []
try
    set x to empty[0]
catch err
    say err
end
```
