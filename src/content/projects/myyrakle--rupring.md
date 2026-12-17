---
repo: "myyrakle/rupring"
name: "rupring"
description: "Spring Comes to Rust"
readmeQualityOk: true
url: "https://github.com/myyrakle/rupring"
homepage: "https://docs.rs/rupring/latest/rupring"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["hacktoberfest"]
stars: 9
forks: 1
openIssues: 33
closedIssues: 138
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2023-09-23T14:13:13Z"
lastCommitAt: "2026-12-17T05:31:27Z"
lastReleaseAt: "2024-08-28T12:55:54Z"
status: "thriving"
tags: ["hidden_gem", "under_pressure"]
healthScore: 96
undervaluedScore: 43
maintainers: ["myyrakle"]
openGraphImageUrl: "https://opengraph.githubassets.com/28b7b08be302127242cad72735979ab920307971da723d26376b2ba2c0e76219/myyrakle/rupring"
---

# rupring

  [](https://github.com/myyrakle/rupring/blob/master/LICENSE)

Spring Comes to Rust

## Get Started

required dependency list

```toml
rupring = "0.14.1"
serde = { version="1.0.193", features=["derive"] }
```

And you can write your server like this:

```rust
#[derive(Debug, Clone, Copy)]
#[rupring::Module(controllers=[HomeController{}], modules=[])]
pub struct RootModule {}

#[derive(Debug, Clone)]
#[rupring::Controller(prefix=/, routes=[hello, echo])]
pub struct HomeController {}

#[rupring::Get(path = /)]
pub fn hello(_request: rupring::Request) -> rupring::Response {
    rupring::Response::new().text("Hello, World!".to_string())
}

#[rupring::Get(path = /echo)]
pub fn echo(request: rupring::Request) -> rupring::Response {
    rupring::Response::new().text(request.body)
}

fn main() {
    rupring::run(RootModule {})
}
```

And if you run the program, it will work fine.  

## API Documentation

Rupring can serve OpenAPI documentation viewers at `/docs`.

Scalar API Reference is the recommended viewer. Until a release includes
Scalar, use the Git version of Rupring for this example:

```toml
rupring = { git = "https://github.com/myyrakle/rupring.git" }
```
