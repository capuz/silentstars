---
repo: "aether-lang-dev/aether"
name: "aether"
description: "An actor-based systems language that compiles to readable C. Native, no VM, no garbage collector."
readmeQualityOk: true
url: "https://github.com/aether-lang-dev/aether"
homepage: "https://aether-lang.dev"
language: "C"
languages: ["C", "Shell"]
languagePcts: [56, 38]
topics: ["compiler", "programming-language", "actor-model", "concurrency", "systems-programming", "actors", "capability-security", "compiles-to-c", "language", "no-gc"]
stars: 111
forks: 8
openIssues: 40
closedIssues: 1708
watchers: 1
contributors: 7
recentReleases: 2
createdAt: "2025-03-07T02:23:27Z"
lastCommitAt: "2026-12-16T01:52:34Z"
lastReleaseAt: "2026-09-29T16:03:15Z"
status: "thriving"
tags: ["needs_contributors", "funded", "community_hub"]
healthScore: 99
undervaluedScore: 52
maintainers: ["paul-hammant", "github-actions[bot]", "nicolas-maman"]
openGraphImageUrl: "https://opengraph.githubassets.com/0e2feacdfafd789fb9659807d9b9cb40b0f75571f8fc804b4e63675379884e67/aether-lang-dev/aether"
fundingLinks: ["GITHUB:https://github.com/nicolas-maman"]
discussionCount: 21
---

# Aether Programming Language

Aether is a compiled language built around actors. A program compiles to C and from there to a native executable, with no virtual machine and no garbage collector. Code can be confined to a list of what it may touch (files, the network, other processes), written in the source and enforced by the compiler, and on Linux and FreeBSD also at the C library boundary.

[aether-lang.dev](https://aether-lang.dev/) · [Try it in the browser](https://aether-lang.dev/repl.html) · [The tutorial](https://github.com/aether-lang-dev/aether/blob/HEAD/docs/tutorial.md)

## A first look

An actor is state that only messages reach. `spawn` starts one, `!` sends
to it without waiting, and the runtime spreads actors over every core:

```aether,run
message Greet {
    name: string
}

actor Greeter {
    state greeted = 0

    receive {
        Greet(name) -> {
            greeted = greeted + 1
            println("Hello, ${name}! (${greeted})")
        }
    }
}

main() {
    greeter = spawn(Greeter())
    greeter ! Greet { name: "Ada" }
    greeter ! Greet { name: "Grace" }
    wait_for_idle()
}
```

```output
Hello, Ada! (1)
Hello, Grace! (2)
```
