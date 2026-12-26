---
repo: "zhiyi7/steadkey"
name: "steadkey"
description: "Turn an ESP32-S3 or RP2350 into an open-source, YubiKey 5C-compatible security key that works over USB on macOS and Windows. With an ESP32-S3, you can also use passkeys over Bluetooth on Windows."
readmeQualityOk: true
url: "https://github.com/zhiyi7/steadkey"
language: "C"
languages: ["C"]
languagePcts: [55]
topics: ["bluetooth", "esp32", "fido2", "openpgp", "passkey", "piv", "rp2350", "totp", "u2f", "webauthn"]
stars: 17
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-12-20T14:53:25Z"
lastCommitAt: "2026-12-26T10:32:01Z"
lastReleaseAt: "2026-12-26T10:26:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 37
maintainers: ["zhiyi7"]
openGraphImageUrl: "https://opengraph.githubassets.com/7e7ea21239baf4b23ac8bc61cde87659d5285faf0233cb9f1b10aab950779f3d/zhiyi7/steadkey"
---

# SteadKey

[English](https://github.com/zhiyi7/steadkey/blob/HEAD/README.md) · [简体中文](https://github.com/zhiyi7/steadkey/blob/HEAD/README.zh-CN.md)

**An open-source hardware security key compatible with YubiKey 5C, designed for a daily experience close to the 5C.**

Turn a common development board into a pocket security key: plug it into USB for passkeys, U2F, one-time codes (TOTP), PIV / OpenPGP smart cards, and dual USB OTP slots — and on **Windows, connect directly over Bluetooth as a passkey**.

- **ESP32-S3 SuperMini (Recommended)**: Supports capacitive touch confirmation for an everyday feel close to YubiKey 5C, plus dual USB and Bluetooth (BLE) connectivity.
- **RP2350-Zero (Alternative)**: Already have one on hand? It works great as a dedicated USB security key with a data cable and the built-in button.

---

## Quick Try

Open the **[SteadKey Web Portal](https://steadkey.zhiyi-25c.workers.dev)** (Chrome / Edge or another Chromium-based browser recommended) to jump straight into either tool:
