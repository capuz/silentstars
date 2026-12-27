---
repo: "qoretechnologies/qore"
name: "qore"
description: "Qore Programming Language"
readmeQualityOk: true
url: "https://github.com/qoretechnologies/qore"
language: "C++"
languages: ["C++", "QuakeC", "C"]
languagePcts: [44, 28, 24]
topics: ["qore", "qore-language", "programming-language"]
stars: 66
forks: 17
openIssues: 298
closedIssues: 7067
watchers: 12
contributors: 26
recentReleases: 0
createdAt: "2015-07-20T10:52:09Z"
lastCommitAt: "2026-12-27T14:29:11Z"
lastReleaseAt: "2017-03-09T15:59:34Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 99
undervaluedScore: 51
maintainers: ["davidnich"]
openGraphImageUrl: "https://opengraph.githubassets.com/2167b4d7bef11a236aa96941946b3485fc22c77272c8499d5e5c01c5c95e857c/qoretechnologies/qore"
discussionCount: 1
---

# Qore

Qore is an open-source programming language for integration and automation. It connects databases, network services,
files and AI models, and runs the work in real threads.

```qore
# call a function for each element of a list, in worker threads
list<auto> squares = parallel_map(int sub (int n) { return n * n; }, (1, 2, 3, 4));
printf("%y\n", squares);

# two threads that take the same locks in opposite orders would deadlock: Qore raises an exception instead
Mutex a();
Mutex b();
Counter ready(2);
Queue results();
code worker = sub (Mutex first, Mutex second) {
    first.lock();
    on_exit first.unlock();
    ready.dec();
    ready.waitForZero();
    try {
        second.lock();
        on_exit second.unlock();
    } catch (hash<ExceptionInfo> ex) {
        results.push(ex.err);
    }
};
background worker(a, b);
background worker(b, a);
printf("%s\n", results.get());
```

```
[1, 4, 9, 16]
THREAD-DEADLOCK
```
