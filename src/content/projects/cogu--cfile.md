---
repo: "cogu/cfile"
name: "cfile"
description: "A python C code generator"
readmeQualityOk: true
url: "https://github.com/cogu/cfile"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["c", "code-generation", "python"]
stars: 92
forks: 24
openIssues: 1
closedIssues: 9
watchers: 5
contributors: 2
recentReleases: 1
createdAt: "2017-01-03T13:27:07Z"
lastCommitAt: "2026-12-12T18:46:23Z"
lastReleaseAt: "2026-11-27T21:07:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 96
undervaluedScore: 45
maintainers: ["cogu"]
openGraphImageUrl: "https://opengraph.githubassets.com/f611a2f1a2049efa0cadc8416f1607d8677245be50380131a8d70a2a95400f81/cogu/cfile"
---

# cfile

A C code generator written in Python 3.

## Documentation

Full documentation, guides, and API reference are available at **[cfile.readthedocs.io](https://cfile.readthedocs.io/en/latest/)**.

## Quick Example

```python
import cfile

C = cfile.CFactory()
code = C.sequence()
code.append(C.include_directive("stdio.h", sys=True))
code.append(C.blank())
char_ptr_type = C.type("char", pointer=True)
main_function = C.function("main",
                           "int",
                           params=[C.variable("argc", "int"),
                                   C.variable("argv", char_ptr_type, pointer=True)])
main_body = C.sequence([
    C.statement(C.fn_call("printf", C.str_literal(r"Hello World\n"))),
    C.statement(C.fn_return(0)),
])
code.append(C.declaration(main_function, main_body))
writer = cfile.Writer()
print(writer.write_str(code))
```

Output:

```c
#include <stdio.h>

int main(int argc, char** argv)
{
    printf("Hello World\n");
    return 0;
}
```

## Requirements

Python 3.11+ (required for modern type hinting syntax).

## Changelog

See [CHANGELOG.md](https://github.com/cogu/cfile/blob/HEAD/CHANGELOG.md).
