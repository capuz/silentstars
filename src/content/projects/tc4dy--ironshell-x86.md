---
repo: "tc4dy/ironshell-x86"
name: "ironshell-x86"
description: "Bare-metal x86 shellcode execution & analysis environment in pure 16-bit Assembly. LBA 2-stage bootloader, modular TUI shell, 8 injectable payloads, sandbox layer with 4 enforcement policies, opcode scanning, IVT diffing & register integrity checks, 5 themes, 6 log filters, serial debug - all at ring 0, before any OS."
readmeQualityOk: true
url: "https://github.com/tc4dy/ironshell-x86"
language: "Assembly"
languages: ["Assembly"]
languagePcts: [87]
topics: ["assembler", "assembly", "assembly-x86", "bare-metal", "bare-metal-programming", "baremetal", "blue-team", "exploit-analysis", "low-level", "malware-analysis"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 3
createdAt: "2026-06-05T04:29:57Z"
lastCommitAt: "2026-12-26T20:35:38Z"
lastReleaseAt: "2026-12-26T20:42:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 54
maintainers: ["tc4dy"]
openGraphImageUrl: "https://opengraph.githubassets.com/d123f5f7b81be102211209ed02d75fdfd179d4c6ed2c69166127aceeacb3eec3/tc4dy/ironshell-x86"
---

# ironshell-x86 – Bare-Metal Shellcode Sandbox

**ironshell-x86** is a bare-metal x86 shellcode execution and analysis environment written entirely in 16-bit Assembly. It runs directly from a bootable disk image — no OS, no runtime, no libc. Just raw silicon.

---

## [>>] Features

- [+] **2-Stage Bootloader** — Stage 1 MBR loads the loader via LBA Extended Read (`AH=42h`) with a 3-attempt retry mechanism. Stage 2 loads the core engine, sandbox, theme, and filter modules from disk.
- [+] **Modular Directory Structure** — Code is strictly separated into `boot/`, `config/`, `core/`, `lib/`, and `ui/` for maintainability and isolated testing.
- [+] **TUI Shell** — Full interactive terminal UI with a dual-panel VGA layout, command history (↑↓), page scroll (PgUp/PgDn), and a live execution log.
- [+] **8 Injectable Payloads** — MSGBOX, MEMWALK, PORTPROBE, STACKSMASH, NXPROBE, CPUINFO, IVTDUMP, MEMMAP.
- [+] **Sandbox v2.1.8** — 4 enforcement policies, dynamic opcode scanning up to 512 bytes, `CLI`/`STI` protected IVT snapshot & auto-restore, and register integrity checks (SS, DS, ES, SP).
