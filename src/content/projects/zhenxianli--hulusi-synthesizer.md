---
repo: "ZhenxianLi/Hulusi-Synthesizer"
name: "Hulusi-Synthesizer"
description: "The hulusi is a traditional Chinese musical instrument and a type of free reed instrument. Its gourd-shaped resonating body produces a unique timbre. This is a MATLAB code library that starts with recordings to analyze the harmonic characteristics of the hulusi. Through the superposition of sine waves, it reconstructs the timbre of the hulusi."
readmeQualityOk: true
url: "https://github.com/ZhenxianLi/Hulusi-Synthesizer"
language: "C++"
languages: ["C++", "MATLAB"]
languagePcts: [51, 39]
stars: 26
forks: 0
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-10-01T14:10:55Z"
lastCommitAt: "2026-12-29T11:27:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 24
maintainers: ["ZhenxianLi"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/866020791/2e00bcae-0b38-4b0a-8cf8-60e84291630d"
---

# Hulusi-Synthesizer

[中文](#chinese) | [English](#english)

葫芦丝音色合成器。先从录音中分析葫芦丝的谐波成分，再用正弦波叠加还原音色。

合成引擎用 C++ 编写，可以编译成 VST3 插件，也可以直接用在游戏或其他程序里。目前是单声部原型。

## 项目组成

| 部分 | 位置 | 作用 |
|---|---|---|
| MATLAB | `algorithm-core/matlab/` | 分析录音，提取谐波参数，试听音色 |
| C++ 核心 | `cpp-core/HulusiEngine.h` | 合成引擎，单个头文件，只依赖 C++17 标准库 |
| VST 界面（JUCE） | `vst-juce/` | 把 C++ 核心包装成带界面的 VST3 插件 |

MATLAB 分析得到的谐波参数写在 C++ 核心里，VST 插件调用 C++ 核心发声。

## 在自己的程序中使用

把 `cpp-core/HulusiEngine.h` 复制到你的项目中即可，不需要 JUCE。

```cpp
#include "HulusiEngine.h"

HulusiEngine engine;
engine.prepare(44100);                        // 采样率
engine.setParams(0.6f, 0.12f, 0.003f, 5.0f);  // 参数见下表
engine.noteOn(69, 100);                       // MIDI 音高，力度
float sample = engine.renderSample();         // 每个采样调用一次
engine.noteOff(69);
```

`setParams` 的四个参数依次为：

| 参数 | 默认值 | 插件中的范围 |
|---|---|---|
| 音量 | 0.6 | 0–1 |
| 气声 | 0.12 | 0–0.5 |
| 颤音深度 | 0.003 | 0–0.02 |
| 颤音速度（Hz） | 5 | 0.1–12 |

## 编译 VST3 插件

需要 CMake 3.22 以上版本和支持 C++17 的编译器。Linux 还需要安装 [JUCE 的依赖库](https://github.com/juce-framework/JUCE/blob/8.0.3/docs/Linux%20Dependencies.md)。
