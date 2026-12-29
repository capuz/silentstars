---
repo: "nicolezattarin/OpenCV-parking-lot-detection"
name: "OpenCV-parking-lot-detection"
description: "OpenCV C++ model for free parking lot detection with python Tensorflow CNN classifier."
readmeQualityOk: true
url: "https://github.com/nicolezattarin/OpenCV-parking-lot-detection"
language: "C++"
languages: ["C++", "PureBasic", "Python"]
languagePcts: [38, 36, 25]
topics: ["cnn-classification", "computer-vision", "opencv", "parking-lot", "parking-lot-detection"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2022-05-16T21:18:30Z"
lastCommitAt: "2026-12-29T14:35:27Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 36
maintainers: ["nicolezattarin"]
openGraphImageUrl: "https://opengraph.githubassets.com/34652715c128941a8b5b005158d9136f8b92ff41018f445200d00573d9969217/nicolezattarin/OpenCV-parking-lot-detection"
---

# OpenCV parking lot detection
 
We provide a possible strategy for detecting parking lots in a given camera image, the design is based on [OpenCV](https://opencv.org/) and a CNN classifier implemented using [TensorFlow](https://www.tensorflow.org/).

The code is adapted to analyze images coming from [CNRPark+EXT](http://cnrpark.it) dataset, and [Parking Lot database](https://web.inf.ufpr.br/vri/databases/parking-lot-database/).

## Typical workflow
The src folder contains the code for the classifier, pre- and post-processing of images; data are meant to be saved in the parent directory.
A typical workflow follows.

### CNR DATASET
To download the datasets run:
```
git clone https://github.com/nicolezattarin/OpenCV-parking-lot-detection.git
cd OpenCV-parking-lot-detection
wget http://cnrpark.it/dataset/CNR-EXT_FULL_IMAGE_1000x750.tar
tar -xvf CNR-EXT_FULL_IMAGE_1000x750.tar
wget http://cnrpark.it/dataset/CNR-EXT-Patches-150x150.zip
unzip CNR-EXT-Patches-150x150.zip
wget http://cnrpark.it/dataset/CNRPark-Patches-150x150.zip
unzip CNRPark-Patches-150x150.zip

```

Then, manually check and put the right path in utils.cpp (lines 145, 158), and perform preprocessing:
