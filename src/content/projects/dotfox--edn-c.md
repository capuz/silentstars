---
repo: "DotFox/edn.c"
name: "edn.c"
description: "A fast, zero-copy EDN (Extensible Data Notation) reader written in C11 with SIMD acceleration."
readmeQualityOk: true
url: "https://github.com/DotFox/edn.c"
homepage: "https://edn-format.dev/"
language: "C"
languages: ["C"]
languagePcts: [96]
stars: 192
forks: 2
openIssues: 4
closedIssues: 18
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2025-11-13T15:55:11Z"
lastCommitAt: "2026-12-22T08:53:53Z"
lastReleaseAt: "2026-12-15T21:57:39Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 92
undervaluedScore: 41
maintainers: ["DeLaGuardo"]
openGraphImageUrl: "https://opengraph.githubassets.com/d00b6a026f9ebb5a1a20c4347cd418bdd489e70da64df9f2491fc8882de7296b/DotFox/edn.c"
---

# EDN.C

A fast, zero-copy EDN (Extensible Data Notation) reader and writer written in C11 with SIMD acceleration. Ships with a value-tree writer (compact + pretty-print) and a YAJL-style streaming emitter.

## Quick Start

[Build the library](#installation), then save this as `hello.c` in the repository root.

```c
#include <edn.h>
#include <stdio.h>

int main(void) {
    const char *input = "{:name \"Alice\" :age 30}";
    edn_result_t result = edn_read_document(input, 0);
    if (result.error != EDN_OK) {
        fprintf(stderr, "Line %zu, column %zu: %s\n",
                result.error_start.line, result.error_start.column, result.error_message);
        return 1;
    }

    edn_value_t *name = edn_map_get_keyword(result.value, "name");
    size_t len;
    const char *text = edn_string_get(name, &len);
    if (text) {
        printf("Hello, %.*s!\n", (int)len, text);
    }

    edn_free(result.value);
    return 0;
}
```

On Linux or macOS, run these commands to print `Hello, Alice!`.

```sh
make
cc -std=c11 -Iinclude hello.c libedn.a -lm -pthread -o hello
./hello
```
