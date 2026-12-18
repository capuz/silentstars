---
repo: "Rajaniraiyn/svelte-sound"
name: "svelte-sound"
description: "sound interactions made easy"
readmeQualityOk: true
url: "https://github.com/Rajaniraiyn/svelte-sound"
homepage: "https://svelte-sound.rajaniraiyn.dev/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["svelte", "svelte-action", "sveltekit", "vite", "hacktoberfest"]
stars: 64
forks: 2
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2022-11-26T16:34:31Z"
lastCommitAt: "2026-12-18T22:19:17Z"
lastReleaseAt: "2026-11-26T16:30:22Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 86
undervaluedScore: 34
maintainers: ["Rajaniraiyn", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f13d7454ee3d864b927339e4656c2cdbbb09173acdc44b11c5eeec8382174d55/Rajaniraiyn/svelte-sound"
fundingLinks: ["GITHUB:https://github.com/Rajaniraiyn"]
---

# svelte-sound

Sound effects that follow Svelte's reactivity and component lifecycle.

```sh
bun add svelte-sound
```

## One button

```svelte
<script>
  import { sound } from 'svelte-sound';
</script>

<button {@attach sound('/click.mp3')}>Save</button>
```

## Reactive control

```svelte
<script>
  import { createSound } from 'svelte-sound';

  let volume = $state(0.5);
  let muted = $state(false);
  const click = createSound(() => ({
    src: '/click.mp3',
    volume,
    disabled: muted,
  }));
</script>

<button onclick={() => click.play().catch(console.error)}>Play</button>
<p>{click.state.status} · {click.state.playing} playing</p>
```

Svelte owns cleanup. Volume changes keep the buffer; source changes dispose the old player. Native completion and loading events update reactive state without polling.

Use `preload: 'intent'` on a DOM attachment to load on hover, focus, or pointer down. Use `preload: true` to load on mount.
