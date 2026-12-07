---
repo: "brycewang-stanford/awesome-econometric-books-with-code"
name: "awesome-econometric-books-with-code"
description: "Econometrics textbooks with code, and a Python version of each in StatsPAI, checked against Stata"
readmeQualityOk: true
url: "https://github.com/brycewang-stanford/awesome-econometric-books-with-code"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook"]
languagePcts: [79]
topics: ["causal-inference", "econometrics", "python", "replication", "reproducible-research", "stata", "statspai", "textbook"]
stars: 11
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-27T17:46:46Z"
lastCommitAt: "2026-12-07T14:02:33Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 38
maintainers: ["brycewang-stanford"]
openGraphImageUrl: "https://opengraph.githubassets.com/cfc55fd1cd3199be30bb0ae8095cd7b3ea4d52dde1240194eef6c7c0d4b7cd53/brycewang-stanford/awesome-econometric-books-with-code"
---

# 计量经济学教材及其代码：StatsPAI 复现与 Stata 核对

本仓库包含两部分内容。第一部分是一份计量经济学教材清单，收录提供
**Python、R、Stata 等语言** 代码的教材。第二部分是其中 49 本教材的
Python 复现：每本书的例题都用
[StatsPAI](https://github.com/brycewang-stanford/StatsPAI) 重新计算，并与
Stata 18 的输出逐个数字比较，比较对象包括系数、标准误、检验统计量和样本量 N。

计量经济学教学以 Stata 和 R 为主。本仓库检验的问题是：用 Python 完整地重做
一本教材，能否得到与原书相同的数值结果。在已完成核对的 49 本教材的
13,931 个比较结果中，
13,429 个（96.4%）与 Stata 的相对误差不超过 10⁻⁴；若计入相对误差
不超过 10⁻² 的结果和蒙特卡洛误差范围内一致的模拟结果，这一比例为
98.6%。其余 191 个差异逐一记录了原因，消除这些差异的计划见[路线图](#路线图)。

```python
import statspai as sp
import wooldridge as woo

mroz = woo.data("mroz")
mroz = mroz[mroz["lwage"].notna()]

# Wooldridge 例 15.1。Stata: ivregress 2sls lwage (educ = fatheduc), small
ex15_1 = sp.ivreg("lwage ~ (educ ~ fatheduc)", data=mroz)
print(ex15_1.summary())
```

## 目录

- [复现结果](#复现结果)
- [路线图](#路线图)
- [StatsPAI](#statspai)
- [一致性的核对方法](#一致性的核对方法)
- [教材清单](#教材清单)
- [快速开始](#快速开始)
- [仓库结构](#仓库结构)
- [引用](#引用)

## 复现结果

下表按教材类别列出每本书与 Stata 18 的比较结果。各列的含义如下：

- **一致**：最大相对误差不超过 10⁻⁴，即 `.dta` 数据浮点存储的精度（多数结果在 10⁻¹⁰ 以内）；
- **接近**：最大相对误差不超过 10⁻²；
- **不同**：最大相对误差大于 10⁻²；
- **蒙特卡洛**：两边都是模拟结果（例如置换检验的 p 值），二者之差在三倍蒙特卡洛标准误以内。
