---
repo: "vacationrentalprotocol/vrp-spec"
name: "vrp-spec"
description: "The Vacation Rental Protocol (VRP): an open standard for cryptographically verifiable, host-signed stay offers. Spec + schemas (CC0). HemmaBo is the reference implementation"
readmeQualityOk: true
url: "https://github.com/vacationrentalprotocol/vrp-spec"
homepage: "https://vacationrentalprotocol.com"
language: "HTML"
languages: ["HTML", "JavaScript"]
languagePcts: [72, 28]
topics: ["vrp", "vacation-rental-protocol", "signed-offers", "host-domain-signature", "ed25519", "jwks", "verified-stay-offer", "ai-agents", "agent-traversal", "direct-booking"]
stars: 9
forks: 4
openIssues: 4
closedIssues: 4
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-05-20T19:07:01Z"
lastCommitAt: "2026-12-26T11:00:16Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 88
undervaluedScore: 58
maintainers: ["HemmaBo-se", "claude", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/13cf5ac3556ad0c01caec7aab8d666f9b7f2ba943f2b2f52ece18bb63b14f839/vacationrentalprotocol/vrp-spec"
discussionCount: 3
---

Independent vacation rental hosts need agents to verify the stay offers they publish on their own domains, so guests can book directly with them.

- An open protocol for stay offers signed with Ed25519 on the host’s own domain.
- Agents can verify the signature against the domain’s public keys and check offer freshness.
- A verified offer carries dates, guest count, total price and the host’s booking URL, and the booking terms the host chooses to sign.
- Guests book on the host’s own website. In the HemmaBo example, they pay the host through the host’s Stripe account.
- See a live implementation at [villaakerlyckan.se](https://villaakerlyckan.se/).

The demo above was recorded on a node that runs HemmaBo, the reference implementation. VRP itself needs no HemmaBo account: anyone can verify an offer, run the tests below and implement the specification.

## Try it in one minute

You need Git, Node.js 18 or later and npm. No network access to a node, account or API key is needed after the clone.

```sh
git clone --depth 1 https://github.com/vacationrentalprotocol/vrp-spec.git
cd vrp-spec
npm run verify-vectors
```

Expected output:
