---
repo: "glattziehen/reel"
name: "reel"
description: "Collaborate on videos with your coding agent"
readmeQualityOk: true
url: "https://github.com/glattziehen/reel"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-11-27T09:52:51Z"
lastCommitAt: "2026-12-29T16:07:39Z"
lastReleaseAt: "2026-12-29T08:36:45Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 54
maintainers: ["moritzwilksch", "octo-sts[bot]", "pavelzw"]
openGraphImageUrl: "https://opengraph.githubassets.com/d7363b61075ce057f73b3605d14fdd906cb0d8f569cbc1d998f241233ece5a52/glattziehen/reel"
---

# reel

**Put your agent in the director’s chair.**

https://github.com/user-attachments/assets/5fd9a904-50b9-42ef-8dd0-993dd29245c2

reel lets a coding agent make a video the way it writes any other code. A video is a React component, and what it shows is a function of the frame number. reel checks that component for the mistakes agents make, lets the agent look at its frames, and renders an MP4.

```tsx
import { Clip, Montage, Reel, appear, fade, useFrame } from "reel";

function Title() {
  const frame = useFrame();
  // Fades and rises into place over the first frames.
  return <h1 style={appear(frame)}>Costs rise every year</h1>;
}

export default function Video() {
  return (
    <Reel width={1920} height={1080} fps={30}>
      <Montage>
        <Clip name="title" frames={90}><Title /></Clip>
        <Clip name="end" frames={60} enter={fade()}><h1>and nobody notices</h1></Clip>
      </Montage>
    </Reel>
  );
}
```
