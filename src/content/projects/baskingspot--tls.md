---
repo: "baskingspot/tls"
name: "tls"
description: "TLS 1.3 in Zig: a sans-I/O engine over caller-owned buffers, with blocking, nonblocking, and kTLS integrations."
readmeQualityOk: true
url: "https://github.com/baskingspot/tls"
homepage: "https://baskingspot.dev/tls/"
language: "Zig"
languages: ["Zig"]
languagePcts: [88]
topics: ["cryptography", "network-security", "sans-io", "tls", "tls13", "zig", "zig-lang", "zig-package"]
stars: 8
forks: 1
openIssues: 1
closedIssues: 172
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-05-28T05:43:06Z"
lastCommitAt: "2026-12-03T02:55:49Z"
lastReleaseAt: "2026-11-16T19:13:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 67
maintainers: ["mattrobenolt", "norm-at-baskingspot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1252016105/090ee7d5-db4c-40d1-b721-89348536992f"
---

TLS 1.3 in Zig: a sans-I/O engine over caller-owned buffers, with blocking, nonblocking, and kTLS integrations.

**Warning: the default `native` backend is for development and iteration, not
production.** No independent security review exists for native, and its record
AEAD is about 5x slower than libcrypto at 4 KiB. Production builds must select
`-Dcrypto=openssl` or `-Dcrypto=aws-lc`.

Native does not support RSA signing, encrypted PEM, or ML-KEM-1024. A native
server needs an ECDSA P-256/P-384 or Ed25519 credential. Native loads Ed25519
keys, verifies Ed25519 chain signatures, and signs and verifies Ed25519
CertificateVerify.

The engine is a TLS 1.3 state machine. You feed it the bytes you read off the
wire and it hands back the bytes to write. The socket, the event loop, and the
buffers stay yours. The `tls_std`, `tls_nonblocking`, and `tls_ktls` modules
drive that engine over a transport; the core never opens one.

The libcrypto builds are faster than OpenSSL's libssl on every comparable
application-data row measured, on x86_64, aarch64, and macOS Apple Silicon.
Against rustls they win on AES-GCM on all three, and lose on small ChaCha20
records.
