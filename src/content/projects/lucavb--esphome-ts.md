---
repo: "lucavb/esphome-ts"
name: "esphome-ts"
description: "TypeScript client for the Esphome Native API interface"
readmeQualityOk: true
url: "https://github.com/lucavb/esphome-ts"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 10
forks: 6
openIssues: 2
closedIssues: 3
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2020-03-29T16:32:05Z"
lastCommitAt: "2026-12-31T11:25:34Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 86
undervaluedScore: 73
maintainers: ["lucavb", "semantic-release-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/861db6d2034d69696ff664750926230c02c87120dac30f32909eea2f14571aa2/lucavb/esphome-ts"
---

# esphome-ts

This is a client library for use with [esphome](https://esphome.io).

## Example use

```typescript
import { EspDevice, SwitchComponent } from 'esphome-ts';
import { filter, tap } from 'rxjs';

const device = new EspDevice('my_esp.local');
const subscription = device.discovery$
    .pipe(
        filter((value) => value),
        tap(() => {
            const sw = device.components['test_switch'] as SwitchComponent;
            sw.state$.subscribe((value) => {
                console.log(sw.status);
            });
        }),
    )
    .subscribe();

// Call `subscription.unsubscribe()` to stop watching, and `device.terminate()`
// to tear the device down for good.
```

`rxjs` (>= 7.8) is a peer dependency: install it next to the library (`npm install esphome-ts rxjs`).

### API encryption

If your device's YAML contains `api: encryption: key:`, pass that base64 key as the
`encryptionKey` option:

```typescript
const device = new EspDevice('my_esp.local', '', 6053, {
    encryptionKey: 'qWHsO5CS0tz2Y4ZGYMicOAyFGIrWlu3wVHm8HTEIBms=',
});
```
