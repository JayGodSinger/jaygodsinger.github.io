---
title: "常用电脑工具"
published: 2026-12-21
description: "整理常用的电脑工具网站，涵盖压缩、截图、终端、文件搜索、影音与办公。"
tags:
  - 电脑工具
  - 软件推荐
category: "工具"
---

# 常用电脑工具

## 文件管理

### 文件内容搜索
```bash
# 搜索指定类型文件内容
rg "关键字" --glob '*.md'

# 搜索执行类型文件名
rg --files -g '*guide*.md'

```

## 操作系统

### Windows

#### 删除文件
PowerShell 强删，对付只读/隐藏/深层文件更狠
```bash
attrib -r -s -h "F:\DirPath\*.*" /s /d
Remove-Item -Path "F:\DirPath" -Recurse -Force
```

#### 清理系统
C:\Program Files\WindowsApps 多余程序
```bash
Remove-AppxPackage -Package "目录名"

#### 日常工具

[系统常用工具](https://www.mefcl.com/)






```


| 工具 | 简介 | 网址 |
| --- | --- | --- |
| 7-Zip | 免费开源压缩解压工具，支持 7z、ZIP、RAR 等格式 | https://www.7-zip.org/ |
| Everything | 极速本地文件搜索工具，按文件名秒级定位文件 | https://www.voidtools.com/ |
| Notepad++ | 轻量级文本与代码编辑器，支持多种编程语言 | https://notepad-plus-plus.org/ |
| Visual Studio Code | 微软出品的代码编辑器，内置终端与丰富扩展生态 | https://code.visualstudio.com/ |
| ShareX | 免费开源截图与录屏工具，支持标注和快速上传 | https://getsharex.com/ |
| VLC | 跨平台多媒体播放器，支持几乎所有常见音视频格式 | https://www.videolan.org/vlc/ |
| GIMP | 免费开源图像编辑器，适合修图与简单设计 | https://www.gimp.org/ |
| LibreOffice | 免费开源办公套件，兼容 Word、Excel、PPT 格式 | https://www.libreoffice.org/ |
| PDF24 | 在线 PDF 工具箱，支持合并、压缩、拆分与格式转换 | https://www.pdf24.org/en/ |
| CPU-Z | 查看 CPU、主板、内存等硬件信息的轻量工具 | https://www.cpuid.com/softwares/cpu-z.html |
| CrystalDiskInfo | 查看硬盘健康状态与 SMART 信息的工具 | https://crystalmark.info/en/software/crystaldiskinfo/ |
| Dism++ | Windows 系统清理、优化与组件管理工具 | https://www.chuyu.me/en/index.html |
