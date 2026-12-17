---
repo: "fiken/ravac"
name: "ravac"
description: "A really fast Java compiler written in Rust, producing the same class files and diagnostics as javac"
readmeQualityOk: true
url: "https://github.com/fiken/ravac"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["compiler", "java", "javac"]
stars: 10
forks: 0
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 5
createdAt: "2026-12-11T10:20:24Z"
lastCommitAt: "2026-12-17T10:15:24Z"
lastReleaseAt: "2026-12-17T06:14:47Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 70
undervaluedScore: 42
maintainers: ["aleksabl"]
openGraphImageUrl: "https://opengraph.githubassets.com/07e4dbda2c4ef876f6e21a98b7d4c5777ee0bdeefab47ad6e87a39dacabc140f/fiken/ravac"
---

# Ravac

## What?

ravac is a fast compiler for the Java programming language, written in Rust.

## Is it fast?

Yes. Expect 5–20× faster compilation than javac.

For instance, spring-core (738 source files) takes about 2 seconds to compile with a cold javac and 0.6 seconds with a warm one. ravac uses about 110 ms. See the [benchmarks](https://github.com/fiken/ravac/blob/HEAD/bench/README.md#results).

## Does it work?

ravac tries to match javac, also where javac differs from the Java language specification. It passes all active tests in the OpenJDK javac test suite (JDK 21 and 25) and is checked against javac on about 13,000 test cases from the Eclipse compiler (ECJ). It can still fail on your code. Verify its output before you rely on it in production builds.

javac plug-ins and tools that reach into javac internals (Lombok, Error Prone and the like) do not work. Standard annotation processors do: ravac runs them in a JVM.

Other gotchas:
