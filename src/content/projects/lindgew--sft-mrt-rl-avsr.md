---
repo: "LindgeW/SFT-MRT-RL-AVSR"
name: "SFT-MRT-RL-AVSR"
description: "SFT-MRT-DPO/GRPO learning for robust AVSR"
readmeQualityOk: true
url: "https://github.com/LindgeW/SFT-MRT-RL-AVSR"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-03-01T09:06:52Z"
lastCommitAt: "2026-12-19T09:34:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 55
undervaluedScore: 26
maintainers: ["LindgeW"]
openGraphImageUrl: "https://opengraph.githubassets.com/acf0bc6422fa45684ef5d47fd53f5b91fc9412188317de55756df89269d5b7b3/LindgeW/SFT-MRT-RL-AVSR"
---

# SFT-MRT-DPO/GRPO learning for robust AVSR

### Overview
- The core idea is to combine MRT and DPO to train a robust AVSR model. The N-best candidate results decoded by beam search are used for MRT; the one with the highest or second-highest WER among the N results is taken as the rejected example, and the ground-truth is taken as the chosen example for DPO. Notably, before the MRT-DPO training, our AVSR model needs to undergo standard supervised training (i.e., SFT) to obtain the base/reference model.
- Improvement: replace DPO with GRPO; negative WER acts as reward; N-best results produce the group reward scores.
- WER = $\frac{(S + I + D)}{N}$ -> reward = -WER / 1-WER / exp(-3*WER)
- type-aware WER = $\frac{(w_s\*S + w_i\*I + w_d\*D)}{N}$, where $w_s$, $w_i$, $w_d$ control the importance of recognition error type.
  
- [x] Supervised Fine-Tuning (SFT)
- [x] Minimum Risk Training (MRT)
- [x] Direct Preference Optimization (DPO)
- [x] Group Relative Policy Optimization (GRPO)

### Training
> python grpo_trainer.py | grpo_trainer2.py 0 grid
