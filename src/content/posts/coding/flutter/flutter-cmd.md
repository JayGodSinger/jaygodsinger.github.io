---
title: Flutter 常用命令
published: 2026-11-01
description: "Flutter 开发环境要求与常用命令速查：创建、运行、测试与打包。"
tags:
  - AI编程
  - Flutter
  - 命令速查
category: "AI编程"
draft: true
---

# Flutter 命令

## 环境要求

- Flutter SDK 3.10+
- Android Studio / Xcode
- iOS 设备需要 macOS + Xcode

## 源码相关

### 更新依赖

检查依赖是否有更新
```bash
flutter pub outdated
```

按 pubspec.yaml 的约束，尽量升级到兼容的最新版本
```bash
flutter pub upgrade
```

升级到**突破约束**的最新版（会改 pubspec.yaml）
```bash
flutter pub upgrade --major-versions
```

### 安装依赖

```bash
flutter pub get
```

### 格式化代码
格式化所有 Dart 代码

```bash
dart format -l 120 .
```

### 静态分析

```bash
flutter analyze
```

## 运行

```bash
flutter run     # 调试运行

# 指定设备
flutter run -d <device_id>

# Android 模拟器自动使用 10.0.2.2 访问宿主机
# iOS/桌面端使用 localhost
```

## 构建发布

```bash
# Android APK
flutter build apk

# Android App Bundle
flutter build appbundle

# iOS
flutter build ios
```