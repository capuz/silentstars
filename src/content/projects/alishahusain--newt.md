---
repo: "alishahusain/newt"
name: "newt"
description: "🐸 pattern algorithms data structures in javascript pseudo code space time complexity and most common implementation of each algorithm and data structure 🐸"
readmeQualityOk: true
url: "https://github.com/alishahusain/newt"
homepage: "https://github.com/alishahusain/newt"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["algorithms", "dijkstra-algorithm", "heap", "javascript", "tree"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2022-09-11T02:26:10Z"
lastCommitAt: "2026-12-22T20:12:49Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 79
maintainers: ["alishahusain"]
openGraphImageUrl: "https://opengraph.githubassets.com/13a55786efa85f55a763ea0ee469b7e4e3e1885fef228984a3690c6f9b201f8b/alishahusain/newt"
---

# 

## 14 Patterns Algorithim

               🐣 Maximum Sum Subarray of Size K, Longest Substring with K Distinct CharactersString Anagrams, No-repeat Substring, etc.
function findAvgSubArrays(K, arr) {
  const result = [];
  let windowSum = 0, windowStart = 0;
  for (let winEnd = 0; winEnd < arr.length; winEnd++) {
    windowSum += arr[winEnd];   
    if (winEnd >= K - 1) {
      result.push(windowSum / K);             
      windowSum -= arr[windowStart];
      windowStart += 1;                     
    }
  }
  return result;
}
            <img
                src="https://miro.medium.com/max/372/0*o-PhzdP_jd_5L2iq.jpg"
                alt="Sliding Window Pattern"
            />
