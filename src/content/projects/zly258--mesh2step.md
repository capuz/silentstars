---
repo: "zly258/mesh2step"
name: "mesh2step"
description: "Reconstruct STEP B-Reps from STL and other triangle meshes for CAD reuse and reverse engineering: recover analytic surfaces where possible, reduce triangulated fragments and work offline. | 将 STL/OBJ 等三角网格重建为 STEP BRep：识别解析曲面并减少三角面碎片，便于 CAD 二次编辑与工程逆向；转换效果取决于原始网格。"
originalDescription: "Reconstruct STEP B-Reps from STL and other triangle meshes for CAD reuse and reverse engineering: recover analytic surfaces where possible, reduce triangulated fragments and work offline. | 将 STL/OBJ 等三角网格重建为 STEP BRep：识别解析曲面并减少三角面碎片，便于 CAD 二次编辑与工程逆向；转换效果取决于原始网格。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zly258/mesh2step"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["3d", "cad", "mesh", "python", "reverse-engineering", "step", "brep", "converter", "mesh-to-step", "opencascade"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-12-05T12:27:04Z"
lastCommitAt: "2027-01-01T11:41:45Z"
lastReleaseAt: "2026-12-25T08:53:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 79
undervaluedScore: 53
maintainers: ["zly258"]
openGraphImageUrl: "https://opengraph.githubassets.com/12c8b63e12843c66d4ba108dd205e16a0a7a8d79104df4e894ee281da9074e8d/zly258/mesh2step"
fundingLinks: ["CUSTOM:https://ifdian.net/a/zhangly1403", "CUSTOM:https://ifdian.net/order/create?user_id=3db8e630e6dc11f1b37452540025c377"]
---

Got scanned meshes, equipment models, or legacy STL files that are hard to keep designing in CAD? Mesh2STEP is based on Open CASCADE (OCP). It recognizes geometry, reconstructs surfaces and solids, and independently reads the exported STEP to check the actual result, rather than simply exporting triangle by triangle.

**STL · OBJ · PLY · OFF · GLB/GLTF · 3MF · FBX → STEP (AP214 / AP203 / AP242)**

## Why try it

- **Mechanical reverse engineering**: Recovers analytic surfaces, mechanical features, complex surfaces, and multi-body geometry, reducing mesh fragments for later CAD use.
- **Large and multi-body models**: Uses actual closed components, FBX object hierarchy, and instance positions to rebuild piece by piece wherever possible, reducing misjudgment of complex wholes.
- **Surface-first**: Handles analytic surfaces, NURBS surfaces where the measured source supports them, and finally reference patch grading. A reference-level model is not called a success.
- **Inspectable results**: 3D preview, sectioning, deviation heatmaps, free edges, and an independent STEP quality report.
- **Offline, free, batch-capable**: No uploading models or subscriptions.
