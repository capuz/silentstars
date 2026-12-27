---
repo: "hookprobe/hookprobe"
name: "hookprobe"
description: "🛡️ The AI that blocks hackers while you sleep. Runs on cheap hardware. When someone in Tokyo gets attacked, you're protected in 30 seconds. Source-available: free for home networks and university research, commercial licence for businesses. One node's detection → everyone's protection."
readmeQualityOk: true
url: "https://github.com/hookprobe/hookprobe"
homepage: "https://hookprobe.com"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [42, 39]
topics: ["ai-security", "cybersecurity", "ids", "iot-security", "ips", "siem", "small-business", "soar", "threat-detection", "threat-intelligence"]
stars: 55
forks: 9
openIssues: 7
closedIssues: 230
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2024-06-22T19:52:52Z"
lastCommitAt: "2026-12-27T15:17:36Z"
lastReleaseAt: "2025-12-07T09:41:18Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 56
maintainers: ["hookprobes", "homepods"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/818765314/cf164606-6677-48e1-88ee-b2f6a5676a87"
fundingLinks: ["GITHUB:https://github.com/hookprobe", "OPEN_COLLECTIVE:https://opencollective.com/hookprobe", "CUSTOM:https://hookprobe.com/pricing"]
discussionCount: 4
---

Current release: <a href="docs/releases/v0.0-26.md"><strong>HookProbe OS v0.0-26 "Zamolxis"</strong></a> (pre-release)

---

## Production readiness

(<a href="tools/release-gate/score.toml"><code>tools/release-gate</code></a>) ·

| Area (weight) | Score | Verified or accepted | Left before production |
|---|---|---|---|
| Kernel & datapath (35 %) | 80 % | OTA update, rollback, watchdog, crash record, RTC, power-loss torture, enclosure thermal, factory reset, DNS under load, LAN client end to end, WPA3-SAE + PMF | final 72 h soak (½: candidate soak PASS), client scale, Wi-Fi TX-stall root cause (½: mitigated), Wi-Fi vendor firmware fix |
| Security & isolation (30 %) | 86 % | secure-boot fuses (not fitted: risk accepted), RPMB rollback (not built: risk accepted), pinned operator key, OS-image verifier, signed WAN config, dedicated workload key, dedicated model key, parsers-in-EL0 sign-off, parser fuzzing, Mission Control e2e (PQ TLS), replay guard + rate limits, G46 config review | signing-key custody, OTP provisioning |
