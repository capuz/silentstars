---
repo: "Cognigy/SocketClient"
name: "SocketClient"
description: "A JavaScript client that can be used to connect to Cognigy.AI Socket Endpoints"
readmeQualityOk: true
url: "https://github.com/Cognigy/SocketClient"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["cognigy", "boron"]
stars: 9
forks: 2
openIssues: 3
closedIssues: 1
watchers: 10
contributors: 21
recentReleases: 0
createdAt: "2017-04-03T12:20:21Z"
lastCommitAt: "2026-12-29T13:51:09Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "community_watch"]
healthScore: 64
undervaluedScore: 34
maintainers: ["cognigy-devi[bot]", "smohite-nice", "cognigy-renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/894b900168760b0d184b368b1ba0855c105c79e549fe5e3764063df358f752ea/Cognigy/SocketClient"
---

# Cognigy Socket Client

This package is used to create a connection to Cognigy.AI via a Socket Endpoint.  
You can read about setting up a Socket Endpoint in [our platform documentation](https://docs.cognigy.com/ai/endpoints/socketio/)

## Installation

Install this module using the following `npm` command

```
npm install @cognigy/socket-client
```

## Usage

```javascript
const { SocketClient } = require("@cognigy/socket-client");

(async () => {
  // create a client instance with a socket url and an url token
  const client = new SocketClient("https://socket.url", "socket-token", {
    // if you use node, internet explorer or safari, you need to enforce websockets
    forceWebsockets: true,
  });

  // register a handler for messages
  client.on("output", (output) => {
    console.log("Text: " + output.text + "   Data: " + output.data);
  });

  // establish a socket connection (returns a promise)
  await client.connect();

  // send a message with text, text and data, data only
  client.sendMessage("hello there");
  client.sendMessage("hello there", { color: "green" });
  client.sendMessage("", { color: "green" });
})();
```
