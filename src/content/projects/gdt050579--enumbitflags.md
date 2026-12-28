---
repo: "gdt050579/EnumBitFlags"
name: "EnumBitFlags"
description: "An enum bit flag crate for Rust"
readmeQualityOk: true
url: "https://github.com/gdt050579/EnumBitFlags"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2022-12-10T16:37:41Z"
lastCommitAt: "2026-12-28T07:57:54Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 55
undervaluedScore: 33
maintainers: ["gdt050579"]
openGraphImageUrl: "https://opengraph.githubassets.com/512709a88aab5ccd64833d240b4bb1b208ffba0e9a7ffc09bf09cf7aed2afa5b/gdt050579/EnumBitFlags"
discussionCount: 1
---

# EnumBitFlags
A proc-macro crate for Rust that allows creating bit flags enums.

How to use:
1. First you need to this crate to your `cargo.toml` file:
```toml
[dependencies]
EnumBitFlags = "1.1"
```

2. Then, you can use it in your Rust project like this:
```rs
#[EnumBitFlags]
enum MyFlags {
  Flag_1 = 0x0001,
  Flag_2 = 0x0002,
  Flag_3 = 0x0004
}

fn main() {
  let flags = MyFlags::Flag_1 | MyFlags::Flag_2;
  
  // check if a flag is set (via .contains(...) method)
  if flags.contains(MyFlags::Flag_1) {
    println!("Flag_1 is present");
  }
  
  // check if a flag is set (via AND operation)
  if (flags & MyFlags::Flag_2) == MyFlags::Flag_2 {
    println!("Flag_2 is present");
  }
}
```

Moreover, the following function allows you to create an object from a numeric value:
`fn from_value(value: T) -> Option<Self>` where `T` is an unsigned numeric type (`u8`, `u16`, `u32`, `u64`).

```rust
#[EnumBitFlags]
enum MyFlags {
  Flag_1 = 0x0001,
  Flag_2 = 0x0002,
  Flag_3 = 0x0004
}

fn main() {
  if let Some(y) = MyFlags::from_value(5) {
        println!("{y}");
    }
    else {
        eprintln!("Could not create value!");
    }
}
```
