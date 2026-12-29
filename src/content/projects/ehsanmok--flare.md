---
repo: "ehsanmok/flare"
name: "flare"
description: "Full Networking Stack for Mojo🔥"
readmeQualityOk: true
url: "https://github.com/ehsanmok/flare"
homepage: "https://ehsanmok.github.io/flare/"
language: "Mojo"
languages: ["Mojo", "Lean"]
languagePcts: [74, 20]
topics: ["mojo-lang", "networking", "stacks", "async", "fullstack", "fuzz-testing", "lean4", "performant", "security-first"]
stars: 88
forks: 13
openIssues: 1
closedIssues: 21
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2026-02-20T04:18:48Z"
lastCommitAt: "2026-12-29T17:36:43Z"
lastReleaseAt: "2026-06-22T16:26:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 45
maintainers: ["ehsanmok", "winding-lines"]
openGraphImageUrl: "https://opengraph.githubassets.com/835e5310f6f69bdc89d314ca7dccaf38521fdefa8c19d34f54ee639d670c4172/ehsanmok/flare"
---

```mojo
from flare.prelude import *

def hello(req: Request) -> Response:
    return ok("hello")

def main() raises:
    var r = Router()
    r.get("/", hello)
    var srv = HttpServer.bind(SocketAddr.localhost(8080))
    srv.serve(r^, num_workers=2)
```

A version-aware client negotiates HTTP/2 via ALPN, and you can opt into HTTP/3:

```mojo
from flare.prelude import *

def main() raises:
    with HttpClient("https://example.com", prefer_http3=True) as c:
        var r = c.get("/")
        print(r.status, r.text())
```

## Why flare

flare is a full networking stack for Mojo: HTTP/1.1, HTTP/2, and HTTP/3 server and client (HTTP/3 over QUIC), WebSocket, TLS, TCP, UDP, Unix sockets, DNS, plus pure-Mojo async PostgreSQL and Redis clients, all in one library on top of one non-blocking reactor. Drop to raw sockets when HTTP isn't the right shape. The codecs and protocol state machines are [proved against the RFCs in Lean 4](#formal-verification).
