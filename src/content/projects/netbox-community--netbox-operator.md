---
repo: "netbox-community/netbox-operator"
name: "netbox-operator"
description: "[INCUBATING] A Kubernetes operator to manage NetBox resources directly through Kubernetes."
readmeQualityOk: true
url: "https://github.com/netbox-community/netbox-operator"
language: "Go"
languages: ["Go"]
languagePcts: [93]
stars: 157
forks: 28
openIssues: 14
closedIssues: 22
watchers: 5
contributors: 27
recentReleases: 0
createdAt: "2024-07-17T20:42:50Z"
lastCommitAt: "2026-11-30T15:15:34Z"
lastReleaseAt: "2025-06-16T09:26:12Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 41
maintainers: ["dependabot[bot]", "github-actions[bot]", "jstudler"]
openGraphImageUrl: "https://opengraph.githubassets.com/14e0df22ff7729a4d3885a8b223c4c7494542a542d7e6f847fce66add1343a4e/netbox-community/netbox-operator"
discussionCount: 3
---

# NetBox Operator

**Disclaimer:** This project is currently under development and may change rapidly, including breaking changes. Use with caution in production environments.

NetBox Operator extends the Kubernetes API by allowing users to manage NetBox resources – such as IP addresses, prefixes, L2VPNs and ASNs – directly through Kubernetes. This integration brings Kubernetes-native features like reconciliation, ensuring that network configurations are maintained automatically, thereby improving both efficiency and reliability.

## The Claim Model
The NetBox Operator implements a "Claim Model" which is also used in the Kubernetes PersistentVolumeClaims (PVCs).
In this case, instead of disk storage, NetBox Operator dynamically allocates network resources (Prefixes, IP Addresses, and ASNs) based on claims submitted via custom resources.

### Purpose
This model ensures a declarative management of IP addressing, subnet allocation, and ASN assignment, with full NetBox integration.
The users will create claims (PrefixClaims, IPAddressClaims & AsnClaims), and the NetBox Operator will resolve them into actual Prefixes, IPAddresses and Asns within a designated parent resource.
