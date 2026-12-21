---
repo: "hookprobe/hookprobe"
name: "hookprobe"
description: "🛡️ The AI that blocks hackers while you sleep. Runs on cheap hardware. When someone in Tokyo gets attacked, you're protected in 30 seconds. Source-available: free for home networks and university research, commercial licence for businesses. One node's detection → everyone's protection."
readmeQualityOk: true
url: "https://github.com/hookprobe/hookprobe"
homepage: "https://hookprobe.com"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [41, 39]
topics: ["ai-security", "cybersecurity", "ids", "iot-security", "ips", "siem", "small-business", "soar", "threat-detection", "threat-intelligence"]
stars: 56
forks: 9
openIssues: 6
closedIssues: 217
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2024-06-22T19:52:52Z"
lastCommitAt: "2026-12-21T19:47:55Z"
lastReleaseAt: "2025-12-07T09:41:18Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 56
maintainers: ["homepods", "hookprobes", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/818765314/cf164606-6677-48e1-88ee-b2f6a5676a87"
fundingLinks: ["GITHUB:https://github.com/hookprobe", "OPEN_COLLECTIVE:https://opencollective.com/hookprobe", "CUSTOM:https://hookprobe.com/pricing"]
discussionCount: 4
---

Current release: <a href="docs/releases/v0.0-26.md"><strong>HookProbe OS v0.0-26 "Zamolxis"</strong></a> (pre-release)

---

## Production readiness

(<a href="tools/release-gate/score.toml"><code>tools/release-gate</code></a>) ·

| Area (weight) | Score | Verified | Left before production |
|---|---|---|---|
| Kernel & datapath (35 %) | 73 % | OTA update, rollback, watchdog, crash record, RTC, power-loss torture, factory reset, DNS under load, LAN client end to end, WPA3-SAE + PMF | final 72 h soak (½: candidate soak PASS), enclosure thermal, client scale, Wi-Fi TX-stall root cause (½: mitigated), Wi-Fi vendor firmware fix |
| Security & isolation (30 %) | 64 % | pinned operator key, OS-image verifier, signed WAN config, parsers-in-EL0 sign-off, parser fuzzing, Mission Control e2e (PQ TLS), replay guard + rate limits, G46 config review | signing-key custody, OTP provisioning, secure-boot fuses, RPMB rollback, dedicated workload key (½: interim key), dedicated model key (½: interim key) |
| Detection & test (15 %) | 83 % | rule reload without heap growth, signed alert webhook, QEMU gate green, host unit tests, full AP loop under QEMU | household false-positive corpus |
