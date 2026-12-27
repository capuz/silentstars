---
repo: "EVaillant/lockfree-object-pool"
name: "lockfree-object-pool"
description: "Object Pool LockFree in Rust"
readmeQualityOk: true
url: "https://github.com/EVaillant/lockfree-object-pool"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 49
forks: 5
openIssues: 2
closedIssues: 5
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2021-01-20T18:06:17Z"
lastCommitAt: "2026-12-27T12:47:09Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 90
undervaluedScore: 32
maintainers: ["EVaillant", "viftode4"]
openGraphImageUrl: "https://opengraph.githubassets.com/33e3c35b84f979acc8ada4cf714ed379ffa2d435fc243b64dec9dafdedbe6ede/EVaillant/lockfree-object-pool"
---

# Lock Free Object Pool
https://docs.rs/lockfree-object-pool)  [](https://codecov.io/gh/EVaillant/lockfree-object-pool)

A thread-safe object pool collection with automatic return.

Some implementations are lockfree :
* LinearObjectPool
* SpinLockObjectPool

Other use std::Mutex :
* MutexObjectPool

And NoneObjectPool basic allocation without pool.

### Usage
```toml
[dependencies]
lockfree-object-pool = "0.1"
```
```rust
extern crate lockfree_object_pool;
```

### Example

The general pool creation looks like this for
```rust
 let pool = LinearObjectPool::<u32>::new(
     ||  Default::default(), 
     |v| {*v = 0; });
```

And use the object pool 
```rust
  let mut item = pool.pull();
  *item = 5;
  ...  
```
At the end of the scope item return in object pool.

### Interface
All implementations support same interface :
