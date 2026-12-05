---
repo: "Tangerino/micropython-msgpackc"
name: "micropython-msgpackc"
description: "Fast MessagePack for MicroPython, written in C: a drop-in replacement for Peter Hinch's umsgpack, up to 120x faster dumps and 25x faster loads on ESP32. msgpack.org[MicroPython]"
readmeQualityOk: true
url: "https://github.com/Tangerino/micropython-msgpackc"
language: "C"
languages: ["C", "Python"]
languagePcts: [41, 41]
topics: ["binary-serialization", "c", "embedded", "embedded-systems", "esp-idf", "esp32", "esp32-c3", "esp32-c6", "esp32-p4", "esp32-s3"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-10-18T16:32:12Z"
lastCommitAt: "2026-12-05T11:28:40Z"
lastReleaseAt: "2026-12-05T11:37:30Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 34
maintainers: ["Tangerino"]
openGraphImageUrl: "https://opengraph.githubassets.com/238c02fba59ef4b75b0e5fb9d58460a4d97e760d8df4c592a6207fa8dbdb5340/Tangerino/micropython-msgpackc"
discussionCount: 0
---

# msgpackc — fast MessagePack for MicroPython, in C

`msgpackc` is a [MessagePack](https://msgpack.org) serializer for
[MicroPython](https://micropython.org), written in C as a user module. It is
a drop-in alternative to Peter Hinch's excellent pure-Python
[umsgpack](https://github.com/peterhinch/micropython-msgpack): same API, same
options, same exceptions, same bytes on the wire, but tens of times faster
and allocating a fraction of the memory.

```python
import msgpackc

data = msgpackc.dumps({"id": "sensor-01", "temp": 21.5, "ok": True, "raw": b"\x01\x02"})
obj = msgpackc.loads(data)
```

MessagePack is like JSON, but binary: smaller messages, a `bytes` type, and
no text to parse. A `dict` that takes 60 bytes as JSON takes 36 as
MessagePack, and any MessagePack library in any language reads it.

Time to pack and unpack a list of 20 telemetry records (1 KiB), and heap allocated, per call ([all the figures](https://github.com/Tangerino/micropython-msgpackc/blob/HEAD/docs/BENCHMARKS.md)):
