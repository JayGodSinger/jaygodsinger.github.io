---
title: "RizomUV 简介"
published: 2026-12-30
description: "RizomUV 2025.0 简介：UV 展开与打包、GPU Packing、Virtual Spaces 与 Real Space 两个版本的区别。"
tags:
  - 设计
  - 3D
  - UV
  - RizomUV
category: "设计"
---

# RizomUV 简介

RizomUV 2025.0 是一款专业的 3D 模型 UV 展开与打包工具，由法国 Rizom-Lab 开发，用于把三维模型的表面“摊平”成二维 UV 贴图坐标，方便后续绘制纹理。它本身不是建模软件，而是专门补齐 Maya / Blender / 3ds Max 内置 UV 功能短板的独立专用工具。

## 它是干嘛的

3D 模型要贴纹理，必须先“剪开并摊平”成一张二维图纸（UV），这一步叫 UV 展开（Unwrapping），再把摊开的各块（UV 岛，Island）紧凑地排进贴图空间里，叫 打包（Packing）。RizomUV 就专攻这两件事，而且是这个领域公认的标杆——它的算法源头是 2003 年的 Unfold3D，曾被 Autodesk 用在 Maya 和 SoftImage 里。

## 具体能解决什么问题

- 展开不失真：用类似有限元的方法把复杂曲面尽量无拉伸地摊平

- UV 岛打包紧凑：几千上万个 UV 岛几秒内排满一张贴图，几乎没有重叠

- UDIM / 多瓦片工作流：给大场景、大角色分块贴图用

- 纹理密度控制（Texel Density）：保证模型各部分贴图精度一致

- 接缝与切割策略：Single-Cut、Mosaic、Sharpest Angles、Box 等多种自动切分方式

## 2025.0 版本的关键升级

2025.0 于 2025 年 9 月 15 日 首发（内部版本号 2025.0.96），最重磅的变化是首次引入 GPU 加速打包：

| 新功能 | 说明 |
| --- | --- |
| GPU Packing | 只支持 Windows + NVIDIA CUDA；从底层重写，比 CPU 版快 3-4 倍，瓦片利用率提升 2-4%，能在一分钟内打包 50 万+ UV 岛 |
| 四种打包策略 | Efficient（快）、Padding Perfect（高密度）、Pixel Aligned（像素对齐）、Pixel Art（像素艺术专用） |
| Align UV to 3D 重写 | 按 3D 原始朝向智能对齐 UV 岛，算法彻底重做 |
| Scene Outliner | 类似主流 3D 软件的大纲视图，管理对象层级与可见性 |
| Pack Groups to Tiles | 自动把 UV 岛分组打包进不同 UDIM 瓦片 |
| 保存默认设置 | 所有偏好可存为默认模板，新项目一键复用 |

⚠️ GPU 打包只在 Windows + NVIDIA 显卡上可用（走 CUDA）；macOS 和 Linux 只能用 CPU 版，但 CPU 版本身也已重写优化过。

## 两个版本别搞混

RizomUV 分两条产品线，用途完全不同：

- RizomUV Virtual Spaces (VS) → 面向游戏、影视、动画，UV 会被归一化塞进标准 0-1 空间，不保留真实尺寸

- RizomUV Real Space (RS) → 面向产品设计、激光纹理加工等需要真实物理尺寸的场合，UV 保持与模型 1:1 的实际比例

如果你在做游戏或影视资产，用 Virtual Spaces 就对了；除非你要拿 UV 图纸去做激光雕刻、材料裁切这类物理制造的事，才需要 Real Space。

## 谁在用

游戏美术、影视特效、动画、产品可视化的团队和个人艺术家。插件桥接支持 3ds Max、Blender、Maya 等主流 DCC，复杂模型和多资产量下效率优势明显；简单模型用 DCC 内置 UV 工具就够。

想深入了解某一块吗？比如 GPU 打包的配置要求、和 Blender/Maya 的联动方式，或者 Virtual Spaces 的授权价格，我可以再展开。