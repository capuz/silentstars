---
repo: "researchdao/contracts"
name: "contracts"
description: "Smart contracts for the ResearchDAO."
readmeQualityOk: true
url: "https://github.com/researchdao/contracts"
language: "Solidity"
languages: ["Solidity"]
languagePcts: [97]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2022-03-07T00:48:08Z"
lastCommitAt: "2026-12-02T09:27:26Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 61
maintainers: ["k4m4"]
openGraphImageUrl: "https://opengraph.githubassets.com/a4e5e1689288bbc7c89501a7b801f108d90a5e83dde50ecbca9cfa45f8431889/researchdao/contracts"
---

# ResearchDAO Contracts

## Contents

`DisintermediatedGrants` lets ResearchDAO direct donations to grant recipients without ever holding the funds. Tokens move straight from the donor to the recipient.

1. The multisig whitelists a donor.
2. The donor approves the contract to spend an ERC20 token, then calls `donate` with a commitment amount and a grace period (in seconds, up to the contract's maximum). Nothing is transferred yet.
3. The multisig proposes grants against the donation: a recipient and an amount.
4. Once the donation's grace period has passed since the proposal, anyone can call `disburseGrant`, which transfers the amount from the donor to the recipient. Nothing pays out until someone makes that call.

During the grace period, a donor can stop payment by reducing or revoking their allowance, or by moving the tokens. That transaction must be confirmed before the grace period ends: once a grant is payable, anyone who sees the donor's pending transaction can get `disburseGrant` in ahead of it. The multisig can call `retire` to stop the contract for good.
