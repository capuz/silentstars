---
repo: "chengdongqing/mishop-next"
name: "mishop-next"
description: "Imitation of the Xiaomi Mall, built with next.js + react + ts"
originalDescription: "精仿小米商城，基于next.js + react + ts"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/chengdongqing/mishop-next"
homepage: "https://juejin.cn/post/7507461367584161832"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 40
forks: 19
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-05-24T06:39:14Z"
lastCommitAt: "2026-12-28T14:25:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 46
maintainers: ["chengdongqing"]
openGraphImageUrl: "https://opengraph.githubassets.com/04f38d9426b173bb4e69a408c5c0e6a8211b44b2f67ee04379c70a3691d4d820/chengdongqing/mishop-next"
---

# 小米商城

个人开发演示项目，非小米官方商城。基于 Next.js，包含商品个性化定制（POD）、设计编辑器和运营管理后台。

**Next.js 16 · React 19 · Ant Design 6 · TypeScript 6 · Vite+**

[English](https://github.com/chengdongqing/mishop-next/blob/HEAD/README.en.md) · [快速开始](#-快速开始) · [功能](#-功能一览) · [开发文档](#-开发文档)

## ✨ 功能一览

小米商城是一个完整的全栈电商实践，涵盖消费者商城、可视化商品定制、运营管理与系统管理。既关注用户体验，也关注服务端架构、实时数据与安全边界。

### 🛍️ 商城与运营管理

- **商城业务**：首页导航及商品楼层可视化配置、商品分类、SPU/SKU、规格库存、闪购、新品首发、收藏、购物车、订单支付、售后退款、商品评价与视频管理。
- **运营后台**：商品、分类、客户、订单、评价、首发/闪购与首页内容管理；可视化统计图、访问行为、销售及订单趋势，结合 Socket.IO 实时更新。
- **视觉化配置**：首页首屏分类、顶部导航、快捷入口与商品楼层预览；草稿统一保存/取消、拖拽排序、双击原地编辑。商品图片与分组支持层级式拖拽排序。
- **系统管理**：管理员、可分配角色权限、操作审计、日志诊断与异常追踪（时间、状态、耗时、关联请求、已验证用户和连接 IP）；敏感信息脱敏，权限在服务端校验。

### 🎨 原生 POD 定制与设计编辑器

- **内置可视化设计工作台**：SVG/Canvas 图层编辑、文字与字体、图片/剪贴画、模板、分组、条件可见性、图层顺序、旋转/缩放、裁剪和定位；Zustand 与响应式表单联动。
- **高级图像处理**：WebGL（glfx）样机透视变换、叠加图层、实时效果图、买家图片上传与裁剪；Sharp、浏览器渲染实现图片生成与转换，支持 PNG/WebP 输出。
- **素材与设计包**：素材、字体、颜色、选项等资源管理；授权私有文件存储、设计 ZIP 导入/导出、商品链接导入、资源完整性校验与去重，便于跨环境迁移设计。
- **商品个性化**：每个 SKU 可关联设计与印刷区域，动态表单、必填/条件校验、定制附加费、真实规格/库存和订单冻结快照；后台可下载授权原图，并在满足条件时手动生成高清平面 PNG 用于人工加工（不等同自动印刷履约）。
