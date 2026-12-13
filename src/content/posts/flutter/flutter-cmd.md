---
title: Flutter 常用命令
published: 2026-11-01
draft: true
---

## Flutter 命令

### 环境要求

- Flutter SDK 3.10+
- Android Studio / Xcode
- iOS 设备需要 macOS + Xcode

### 安装依赖

```bash
flutter pub get
```

### 运行

```bash
# 调试运行
flutter run

# 指定设备
flutter run -d <device_id>

# Android 模拟器自动使用 10.0.2.2 访问宿主机
# iOS/桌面端使用 localhost
```

### 构建发布

```bash
# Android APK
flutter build apk

# Android App Bundle
flutter build appbundle

# iOS
flutter build ios
```