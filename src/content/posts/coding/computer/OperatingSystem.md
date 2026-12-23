---
title: 操作系统与常用工具记录
published: 2026-12-20
description: Linux VM 镜像资源，以及 VLC、Kodi 等跨平台媒体播放与家庭影院工具的使用笔记。
image: /assets/images/avatar.avif
tags:
  - AI编程
  - 编程
  - 操作系统
  - 工具
  - Linux
  - VLC
  - Kodi
category: AI编程
lang: zh-CN
draft: false
pinned: false
comment: true
---
# 操作系统
## VM镜像
[Linux VM Images](https://www.linuxvmimages.com/)


## 视频播放器

### VLC
平台覆盖的最全面，PC端、手机端、平板端、电视端通吃。
常见的格式都可以播放，也支持各种网络流、外置设备的播放。可以投屏。
支持“**录制功能**”，相当于“快速剪辑”，迅速截取视频片段，原画质输出。

### Kodi 媒体中心
定位却是家庭影院。各平台安装后的界面是一致的。
![](https://pic2.zhimg.com/80/v2-f297a8249b81079b77a6343f102cb41d_720w.webp)

启动Kodi界面，直接全屏进入家庭影院模式。左侧可以看到，用Kodi可以打造自己的媒体库。
最佳实践是链接你的NAS，Kodi的插件可以自动匹配和下载电影的信息、字幕。之后你就可以在手机、电脑、平板、电视启动Kodi，进入你的专属家庭影院了。
在网上找好**IPTV源（哈哈哈哈，这个也有开源的EvilCult/iptv-m3u-maker）**，配置到Kodi，用它看电视就是分分钟的事儿


### IINA
主要是颜值高，基础功能完善。只支持macOS。
最大特色是画中画播放吧，边工作边小窗看剧

### plyr-网页版
库名字叫 Plyr，Web前端的视频播放器库，前端项目用播放视频的功能。
[官方网站](https://plyr.io/)    [GitHub](https://github.com/sampotts/plyr)

## Unity Android 调试
### 夜神模拟器
- 启动，连接模拟器：adb connect 127.0.0.1:62001
- 列出设备：adb devies


## Windows

### RAR文件损坏修复
```
Rar r -kb "path_to_corrupt_file"
```

### zip分卷
.zip.001 & .zip.002类型的文件的解压缩

各种压缩分卷格式
        rar分卷格式是*.part1.rar,*.part2.rar 等等。
       360分卷压缩出来的文件的名字是*.zip.001、*.zip002之类的形式。
       WinZip分卷压缩出来的文件名是*.zip、*.z01、*.z02之类。
       7z格式分卷命名是从第一箇以*.001开始，第二个是*.002，以此类推。

有时下载的*.zip.001 & *.zip.002类型的文件不能使用winrar进行解压缩，当然你可以下在相应格式的软件，进行解压缩，如果不想，这里有个简单的方法把*.zip.001 & *.zip.002类型的文件先复制成一个*.zip文件，之后在用winrar解压缩。

      1.预处理
       一是先将这几个文件都移动到某个分区的根目录下（比如说我就移到了E盘的根目录下）。
       然后再将文件全都**改名**，改得越简单越好，比如我就都改成了1.zip.001、 1.zip.002和1.zip.003（对最终解压后的文件名无任何影响），其实名字不改也行，可在资源管理器中复制文件名，然后在命令行方式用鼠标右键粘贴）。

       2.合并文件
       打开 **命令提示符**窗口，输入 **E:**进入E盘根目录，
       接着输入这条命令： **copy /B 1.zip.001 + 1.zip.002 + 1.zip.003 1.zip**
     等一会合并完毕。

     3.关闭命令提示符窗口，在E盘根目录下会有一个合并好的**1.zip**文件，使用WinRAR正常解压缩即可。


### 系统激活
到系统输入密匙 J8WVF-9X3GM-4WVYC-VDHQG-42CXT
1. win+R 输入powershell
2. 在弹出的窗口内输 irm massgrave.dev/get.ps1 | iex
3. 弹出窗口选[1]
4. 回到系统查看会显示”激活成功“

### Word
模板 https://www.55.la/word/

### NPU

### 集成显卡和独立显卡同时使用
https://zhuanlan.zhihu.com/p/613005521
## Linux笔记
### Centos
查看磁盘使用情况
#### 1.查看分区和磁盘
lsblk  查看分区和磁盘

#### 2.查看空间使用情况
df -h   查看空间使用情况

#### 3.分区工具查看分区信息
fdisk -l  分区工具查看分区信息

#### 4.查看分区
cfdisk /dev/sda  查看分区

#### 5.查看硬盘label(别名)
blkid  查看硬盘label（别名）

#### 6.统计当前目录各文件夹大小
du -sh ./*   统计当前目录各文件夹大小

#### 7.查看内存大小
free -h  查看内存大小

#### 8.查看CPU核心数
cat /proc/cpuinfo| grep "cpu cores"| uniq  　　查看cpu核心数

### nohup
以下命令在后台执行 root 目录下的 runoob.sh 脚本，并重定向输入到 runoob.log 文件：
nohup /root/runoob.sh > runoob.log 2>&1 &

2>&1 解释：将标准错误2重定向到标准输出&1，标准输出&1 再被重定向输入到 runoob.log 文件

0 – stdin (standard input，标准输入)
1 – stdout (standard output，标准输出)
2 – stderr (standard error，标准错误输出)

### RM 删除文件
#### rm 递归删除目录下某一类型文件
find -name "*.o" | xargs rm -f

## Mac笔记

### icloud
https://www.icloud.com/iclouddrive/

### 游戏发布
https://itunesconnect.apple.com/login

xxx.app 已损坏

sudo spctl --master-disable

绕过公证

sudo xattr -rd com.apple.quarantine /Applications/xxxxxx.app    将 xxxxxx.app 换成你的App名称，比如 Sketch.app

sudo xattr -rd com.apple.quarantine /Applications/Sketch.app

应用签名

如果还不行，那就需要对应用进行本地签名操作了！

xcode-select --install

输入并执行命令对应用签名：

sudo codesign --force --deep --sign - (应用路径)

以上操作如果还不能解决，那就需要尝试关闭SIP系统完整性保护了

检查 SIP 状态   csrutil status
