---
repo: "Spxg/sqlite-wasm-rs"
name: "sqlite-wasm-rs"
description: "wasm32-unknown-unknown bindings to the libsqlite3 library"
readmeQualityOk: true
url: "https://github.com/Spxg/sqlite-wasm-rs"
homepage: "https://noz.cx/blog/sqlite-wasm-rs"
language: "Rust"
languages: ["Rust", "C"]
languagePcts: [62, 38]
topics: ["sqlite", "wasm", "rust"]
stars: 97
forks: 25
openIssues: 1
closedIssues: 27
watchers: 1
contributors: 10
recentReleases: 0
createdAt: "2024-12-22T14:41:13Z"
lastCommitAt: "2026-12-02T09:30:28Z"
lastReleaseAt: "2025-07-20T16:56:00Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 51
maintainers: ["Spxg", "LucaCappelletti94", "mu001999"]
openGraphImageUrl: "https://opengraph.githubassets.com/3cd5a8351aeed3c1dc3f470c45779c9641695625388163245a44bce90faaca90/Spxg/sqlite-wasm-rs"
---

`wasm32-unknown-unknown` bindings to the libsqlite3 library. Try it in the [playground](https://sqlight.dev).

## Usage

```toml
[dependencies]
sqlite-wasm-rs = { version = "0.6", features = ["wasm-bindgen"] }
```

```toml
[dependencies]
# Encryption is supported by SQLite3MultipleCiphers
# See <https://utelle.github.io/SQLite3MultipleCiphers>
sqlite-wasm-rs = { version = "0.6", features = ["wasm-bindgen", "sqlite3mc"] }
```

```toml
[dependencies]
# Encryption is supported by SQLCipher
# See <https://www.zetetic.net/sqlcipher/>
sqlite-wasm-rs = { version = "0.6", features = ["wasm-bindgen", "sqlcipher"] }
```

```rust
use sqlite_wasm_rs as ffi;

fn open_db() {
    // open with memory vfs
    let mut db = std::ptr::null_mut();
    let ret = unsafe {
        ffi::sqlite3_open_v2(
            c"mem.db".as_ptr().cast(),
            &mut db as *mut _,
            ffi::SQLITE_OPEN_READWRITE | ffi::SQLITE_OPEN_CREATE,
            std::ptr::null()
        )
    };
    assert_eq!(ffi::SQLITE_OK, ret);
    assert_eq!(unsafe { ffi::sqlite3_close(db) }, ffi::SQLITE_OK);
}
```

## About VFS

```toml
[dependencies]
sqlite-wasm-vfs = { version = "0.3", features = ["sahpool"] }
```
