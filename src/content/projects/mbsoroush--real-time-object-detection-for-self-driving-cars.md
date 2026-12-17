---
repo: "mbsoroush/Real-Time-Object-Detection-for-Self-Driving-Cars"
name: "Real-Time-Object-Detection-for-Self-Driving-Cars"
description: "Leakage-free benchmark of 9 real-time object detectors (YOLOv8/11, RF-DETR, D-FINE, SSD) on front-camera road scenes: time-based split, one shared evaluator, end-to-end latency on a T4 and side-by-side predictions"
readmeQualityOk: true
url: "https://github.com/mbsoroush/Real-Time-Object-Detection-for-Self-Driving-Cars"
homepage: "https://www.kaggle.com/code/mbsoroush/real-time-object-detection-for-self-driving-cars"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook"]
languagePcts: [100]
topics: ["neural-networks", "object-detection", "deep-learning", "computer-vision", "yolo", "real-time-object-detection", "ssd", "autonomous-driving", "benchmark", "d-fine"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-07-14T15:43:43Z"
lastCommitAt: "2026-12-17T22:58:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 43
maintainers: ["mbsoroush"]
openGraphImageUrl: "https://opengraph.githubassets.com/13b72a2eca6be8c19f94e67872acd2789c5c4ce27076208d3339ada2d9fae994/mbsoroush/Real-Time-Object-Detection-for-Self-Driving-Cars"
---

# 🚗 Real-Time Object Detection for Self-Driving Cars

> **From a YOLO-vs-SSD experiment to a leakage-free benchmark of 9 real-time detectors on front-camera road scenes**

---

## Overview
This repository compares **nine real-time object detectors** on the same task and the same data: finding **cars, trucks, pedestrians, bicyclists and traffic lights** in images from a car-mounted front camera.

The project asks a question that matters for driving, where a model has to be both accurate **and** fast:

> *Which real-time detector gives the best trade-off between accuracy and speed, when every model is trained and evaluated under the same leakage-free protocol?*

Compared models (all fine-tuned from COCO-pretrained weights):

- SSDlite320 (MobileNetV3-Large)  
- SSD300 (VGG16)  
- YOLOv8n  
- YOLO11n  
- YOLO11s  
- RF-DETR nano  
- RF-DETR small  
- D-FINE nano  
- D-FINE small
