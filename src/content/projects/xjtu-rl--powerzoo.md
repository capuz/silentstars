---
repo: "XJTU-RL/PowerZoo"
name: "PowerZoo"
description: "A Reinforcement Learning framework for Electrical Engineering"
readmeQualityOk: true
url: "https://github.com/XJTU-RL/PowerZoo"
homepage: "https://xjtu-rl.github.io/PowerZoo/"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 5
forks: 0
openIssues: 2
closedIssues: 5
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2024-03-18T12:37:14Z"
lastCommitAt: "2026-12-15T09:54:51Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 92
undervaluedScore: 80
maintainers: ["sheldon123z", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/42f191e68c1b8fdbcbd4e558927aa87aacbc91f4986b2a9fe35a6e5f8a878830/XJTU-RL/PowerZoo"
---

# PowerZoo

PowerZoo 是面向电力系统强化学习的 Python 研究框架。它用 OpenDSS 仿真电网，通过统一的 YAML 配置启动多智能体训练或集中控制基线。

[文档导航](https://github.com/XJTU-RL/PowerZoo/blob/HEAD/docs/README.md) · [查看交互演示](https://xjtu-rl.github.io/PowerZoo/) · [配置指南](https://github.com/XJTU-RL/PowerZoo/blob/HEAD/docs/configuration.md) · [VVC 算例库](https://github.com/XJTU-RL/PowerZoo/blob/HEAD/docs/vvc-case-library.md)

## 快速开始

先安装 Miniconda 或 Miniforge，再克隆仓库。以下命令均在仓库根目录执行。

```sh
git clone https://github.com/XJTU-RL/PowerZoo.git
cd PowerZoo
```

**Windows（PowerShell）**

```powershell
powershell -ExecutionPolicy Bypass -File scripts/setup_windows.ps1
conda activate powerzoo-win
```

默认安装 CPU 版本。使用兼容的 NVIDIA 驱动时，可向安装脚本传入 `-TorchFlavor cu124`。[Windows 环境与验证说明](https://github.com/XJTU-RL/PowerZoo/blob/HEAD/docs/windows-runtime.md)

**Linux（Conda，CPU）**

```sh
conda env create -f environment.yml
conda activate PowerZoo
python -m pip install --no-deps -e .
python scripts/check_runtime.py --train
```

运行基线为 Python 3.10。看到 `POWERZOO_RUNTIME_OK` 表示原生 DSS 求解、VVC 工作进程和一次 HAPPO 更新通过。OpenDSS 通过 Python 原生绑定运行，不需要安装 OpenDSS 桌面程序。

### 运行 IEEE 13 节点 VVC

先解析实验配置，再运行 HAPPO 短训练。该预设使用合成时序，用于核对训练链路。
