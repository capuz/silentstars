---
repo: "vxcozy/bridge-ws"
name: "bridge-ws"
description: "WebSocket bridge for CLI AI agents — stream Claude and Codex responses over a persistent connection"
readmeQualityOk: true
url: "https://github.com/vxcozy/bridge-ws"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-19T07:40:25Z"
lastCommitAt: "2026-12-19T16:45:58Z"
lastReleaseAt: "2026-02-19T08:36:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 30
maintainers: ["vxcozy"]
openGraphImageUrl: "https://opengraph.githubassets.com/4fd55b3d801d5b437bb7a61923276f0ad768f286f3e391ab13e22c09e7daffd3/vxcozy/bridge-ws"
---

# bridge-ws

WebSocket bridge for CLI AI agents — stream Claude, Codex, and Ollama responses over a persistent connection.

## Install

```bash
npm install -g bridge-ws
```

Or run without installing:

```bash
npx bridge-ws
```

## Quick start

**1. Start the server:**

```bash
bridge-ws
```

```
╔═══════════════════════════════════════╗
║          bridge-ws v2.1.0            ║
║     CLI AI Agent Bridge              ║
╚═══════════════════════════════════════╝

Found Claude CLI: 1.x.x
bridge-ws running on ws://localhost:9999
Health check: http://localhost:9999/healthz
Press Ctrl+C to stop
```

**2. Connect and send a prompt:**

```js
import WebSocket from "ws";

const ws = new WebSocket("ws://localhost:9999");

ws.on("message", (data) => {
  const msg = JSON.parse(data.toString());

  if (msg.type === "connected") {
    ws.send(JSON.stringify({
      type: "prompt",
      prompt: "Say hello in one sentence.",
      requestId: "req-1",
    }));
  }

  if (msg.type === "chunk") process.stdout.write(msg.content);
  if (msg.type === "complete") ws.close();
  if (msg.type === "error") { console.error(msg.message); ws.close(); }
});
```
