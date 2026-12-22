---
repo: "nili-lang/nili"
name: "nili"
description: "A small, statically typed language that compiles to native code. Memory safe with no garbage collector and no lifetimes."
readmeQualityOk: true
url: "https://github.com/nili-lang/nili"
homepage: "https://www.nili-lang.org"
language: "Rust"
languages: ["Rust", "Shell"]
languagePcts: [42, 29]
topics: ["compiler", "llvm", "memory-safety", "programming-language", "self-hosted", "systems-programming"]
stars: 10
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 7
createdAt: "2026-11-25T17:30:59Z"
lastCommitAt: "2026-12-22T20:23:38Z"
lastReleaseAt: "2026-12-22T17:29:22Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 57
maintainers: ["tuna4ll", "ibrahimnosql"]
openGraphImageUrl: "https://opengraph.githubassets.com/bfb928b4c28b57778aa5c7d54363c50cb8cb00df6bc51e9ac6f22752c2d4c894/nili-lang/nili"
---

# Nili

Nili is a small, statically typed language that compiles to native code. It is memory safe without a garbage
collector and without lifetimes, because a reference only lives for the call it is passed to.

[Website](https://www.nili-lang.org) | [Install](https://www.nili-lang.org/install) |
[Book](https://www.nili-lang.org/book) | [Language guide](https://www.nili-lang.org/docs) |
[Why Nili](https://www.nili-lang.org/docs/why)

```
struct Account { owner: String, balance: int }

func take(a: &mut Account, amount: int) -> Result[int, String] {
    if a.balance < amount { return Err(f"{a.owner} is short"); }
    a.balance -= amount;
    return Ok(amount);
}

func send(from: &mut Account, to: &mut Account, amount: int) -> Result[int, String] {
    undo {
        to.balance += amount;
        take(from, amount)?;
    }
    return Ok(amount);
}

func main() {
    mut ada = Account { owner: String.from("ada"), balance: 100 };
    mut linus = Account { owner: String.from("linus"), balance: 5 };
    print(send(&mut linus, &mut ada, 50));
    print(ada.balance, linus.balance);
}
```

```
Err("linus is short")
100 5
```
