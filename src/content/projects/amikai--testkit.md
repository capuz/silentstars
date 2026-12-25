---
repo: "amikai/testkit"
name: "testkit"
description: "httptest-style Go test doubles for network protocols."
readmeQualityOk: true
url: "https://github.com/amikai/testkit"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["go", "httptest", "netconf", "ntp", "radius", "smtp", "snmp", "synctest", "syslog", "testing"]
stars: 5
forks: 0
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-02T10:19:01Z"
lastCommitAt: "2026-12-25T10:55:01Z"
lastReleaseAt: "2026-12-24T04:12:17Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 58
maintainers: ["amikai"]
openGraphImageUrl: "https://opengraph.githubassets.com/856f1e80d12b5db15f4f25f1a2d0a2ef27c2d27ce86715d710a6b072c5645dec/amikai/testkit"
---

# testkit

Go test doubles for network protocols, in the style of `net/http/httptest`, depending only on the standard library and `golang.org/x`.

## Packages

| Package | Protocol | Highlights |
| --- | --- | --- |
| [`dnstest`](https://github.com/amikai/testkit/blob/HEAD/dnstest) | DNS (UDP/TCP/DoT/DoH) | Dual UDP+TCP on one port for `TC=1` fallback, DoT & RFC 8484 DoH (`HTTPClient()`), mTLS (`NewMTLSServer`, `IssueClientCert`), `CertPool()`, `TLS` state recording, A/AAAA/CNAME/PTR/NS/TXT/MX/SRV/SOA/CAA/SVCB/HTTPS/EDNS0, `Resolver()`, fault hooks, `WaitForQuery` |
| [`modbustest`](https://github.com/amikai/testkit/blob/HEAD/modbustest) | Modbus TCP / MBAPS | MBAP framing over TCP & TLS 1.2+ / mTLS (`NewMTLSServer`, `IssueClientCert`, `IssueClientCertWithRole`, `CertRole` for Role OID `1.3.6.1.4.1.50316.802.1`), `TLS` state recording, FC `0x01`–`0x06`/`0x0F`/`0x10`/`0x16`/`0x17` & MEI `0x2B`/`0x0E` Device ID, `SetStrictAddressing`, per-`Unit` gateway tables & `SetAllowedUnits`, 32/64-bit `WordOrder` codecs, fault hooks, `WaitForRequest` |
