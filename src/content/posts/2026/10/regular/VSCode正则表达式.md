---
title: '🦕VSCode正则表达式'
published: 2026-12-04
description: "VS Code 正则查找替换实战：常用模式、捕获组与批量改写技巧。"
image: "/assets/images/avatar.avif"
tags: []
category: 效率工具
lang: "zh-CN"
---

# 🦕VSCode正则表达式

https://learn.microsoft.com/zh-cn/visualstudio/ide/using-regular-expressions-in-visual-studio

| 目的  | 表达式  |  例子 |
| ------------ | ------------ | ------------ |
| 匹配单个字符  | .  | a.o匹配abo,aco,ado…，不能匹配abbo  |
| 匹配前面任意个表达式（尽可能多）  | \*  | a\*o匹配o ao aao aaao |
| 匹配前面至少1个表达式(尽可能多)  | \+  | a\+o匹配ao aao aaao 不能匹配o  |
| 仅在字符串出现在字符串或一行的开头匹配  | \^  | \^car匹配carmove，不匹配movecar  |
| 仅在字符串出现在文件的结尾时匹配  | $  | car$仅在car出现在文件末尾时匹配  |
| 匹配任何文字字符  | \\w  | a\\wd匹配add和a1d，但不匹配a d  |
| 匹配空白字符  | \\s  | a\\sd匹配a d  |
| 匹配十进制字符  | \\d | \\d匹配"wd03"中的"0"和"3"  |
| 匹配集合中的任何字符  | \[abc\]  | a\[bcd\]匹配ab,ac,ad  |
| 匹配范围中的任何字符  | \[a-z\] | a\[n-t\]匹配ao,ap,aq  |
| 捕获并为括号内的字符隐式编号  | ()  | (\[a-z\])x\\1匹配abxab,baxba但不匹配abba，因为\1指的是第一个括号中的内容  |
| 指定前一个字符出现次数 | {x}  | x(ab){2}x匹配"xababx"  |
| 匹配前面任意个表达式（尽可能少）  | \*\?  | \\w\*\?d匹配"faded"中的"ed"和“fad”，但不会匹配“faded”  |
| 匹配前面至少一个表达式（尽可能少）  | +?  | e\\w+?匹配“faded”中"ed"  |
|   |   |   |
|   |   |   |
|   |   |   |
|   |   |   |
|   |   |   |


最重要的便是 _()_ 捕捉表达式，因为它使得我们能够将字符拆分再任意组合。

在查找中我们使用 **\number**调用捕获的内容，替换中使用 **$number**，下面来看下面这个例子：
const demo = {
  test1: 'test1',
  test2: 'test2',
  test3: 'test3',
  test4: 'test4',
  test5: 'test5',
  test6: 'test6'
};
如果我们想要为每一个test根据字符串的末尾数字创建一个索引，可以首先使用`'(.*?)(\d+)'`选择所有单引号中所有字符串，并按字母和数字分组,然后使用`'$1$2', index: $2`替换所有。最后得到的结果：
const demo = {
  test1: 'test1', index: 1,
  test2: 'test2', index: 2,
  test3: 'test3', index: 3,
  test4: 'test4', index: 4,
  test5: 'test5', index: 5,
  test6: 'test6', index: 6
};



目标

表达式

示例

与任何单个字符匹配（换行符除外）。 有关详细信息，请参阅[任意字符](https://learn.microsoft.com/zh-cn/dotnet/standard/base-types/character-classes-in-regular-expressions#any-character-)。

.

`a.o` 匹配“around”中的“aro”和“about”中的“abo”，但不匹配“across”中的“acro”

零次或多次匹配前面的表达式（匹配尽可能多的字符）。 有关详细信息，请参阅[零次或多次匹配](https://learn.microsoft.com/zh-cn/dotnet/standard/base-types/quantifiers-in-regular-expressions#match-zero-or-more-times-)。

*

`a*r` 匹配“rack”中的“r”，“ark”中的“ar”和“aardvark”中的“aar”

零次或多次匹配任何字符。

.*

`c.*e` 匹配“racket”中的“cke”，“comment”中的“comme”和“code”中的“code”

一次或多次匹配前面的表达式（匹配尽可能多的字符）。 有关详细信息，请参阅[一次或多次匹配](https://learn.microsoft.com/zh-cn/dotnet/standard/base-types/quantifiers-in-regular-expressions#match-one-or-more-times-)。

+

`e+d` 匹配“feeder”中的“eed”和“faded”中的“ed”

一次或多次匹配任何字符。

.+

`e.+e` 匹配“feeder”中的“eed”，但在“feed”中未找到匹配项

零次或多次匹配前面的表达式（匹配尽可能少的字符）。 有关详细信息，请参阅[零次或多次匹配（惰性匹配）](https://learn.microsoft.com/zh-cn/dotnet/standard/base-types/quantifiers-in-regular-expressions#match-zero-or-more-times-lazy-match-)。

*?

由于是惰性匹配，`\w*?d` 匹配“faded”中的“fad”和“ed”而不是“faded”整个词

一次或多次匹配前面的表达式（匹配尽可能少的字符）。 有关详细信息，请参阅[一次或多次匹配（惰性匹配）](https://learn.microsoft.com/zh-cn/dotnet/standard/base-types/quantifiers-in-regular-expressions#match-one-or-more-times-lazy-match-)。

+?

`e\w+?` 匹配“asleep”中的“ee”和“faded”中的“ed”，但在“fade”中未找到匹配项

将匹配字符串定位到[行或字符串的开头](https://learn.microsoft.com/zh-cn/dotnet/standard/base-types/anchors-in-regular-expressions#start-of-string-or-line-)

^

`^car` 仅在出现于行开头时才匹配单词“car”

将匹配字符串定位到[行尾](https://learn.microsoft.com/zh-cn/dotnet/standard/base-types/anchors-in-regular-expressions#end-of-string-or-line-)

\r?$

`car\r?$` 仅匹配位于行末的“car”

将匹配字符串定位到文件末尾

$

`car$` 仅匹配位于文件末尾的“car”

匹配集中的任何单个字符

[abc]

`b[abc]` 匹配“ba”、“bb”和“bc”

匹配的字符范围中的任意字符

[a-f]

`be[n-t]` 匹配“between”中的“bet”、“beneath”中的“ben”和“beside”中的“bes”，但在“below”中未找到匹配项

捕获包含在括号中的表达式并对其进行隐式编号

()

`([a-z])X\1` 匹配“aXa”和“bXb”，但不匹配“aXb”。 “\1”指第一个表达式组“[a-z]”。 有关详细信息，请参阅[捕获组和替换模式](https://learn.microsoft.com/zh-cn/visualstudio/ide/using-regular-expressions-in-visual-studio?view=vs-2022#capture-groups-and-replacement-patterns)。

使匹配无效

(?!abc)

`real(?!ity)` 匹配“realty”和“reality”中的“real”，但不与“现实”匹配。它还发现第二个“真实” (，但不是“现实”中的第一个“真实”) 。

与不在给定字符集中的任意字符匹配。 有关详细信息，请参阅[负字符组](https://learn.microsoft.com/zh-cn/dotnet/standard/base-types/character-classes-in-regular-expressions#negative-character-group-)。

[^abc]

`be[^n-t]` 匹配“before”中的“bef”、“behind”中的“beh”和“below”中的“bel”，但在“beneath”中未找到匹配项

与符号前或符号后的表达式匹配

|

`(sponge|mud) bath` 匹配“sponge bath”和“mud bath”

[对反斜杠后面的字符进行转义](https://learn.microsoft.com/zh-cn/dotnet/standard/base-types/character-escapes-in-regular-expressions)

\

`\^` 匹配字符 ^

指定前面的字符或组的出现次数。 有关详细信息，请参阅 [n 次完全匹配](https://learn.microsoft.com/zh-cn/dotnet/standard/base-types/quantifiers-in-regular-expressions#match-exactly-n-times-n)。

{n}，其中“n”是出现次数

`x(ab){2}x` 匹配“xababx”  
`x(ab){2,3}x` 匹配“xababx”和“xabababx”，但不匹配“xababababx”

[匹配 Unicode 类别中的文本](https://learn.microsoft.com/zh-cn/dotnet/standard/base-types/character-classes-in-regular-expressions#unicode-category-or-unicode-block-p)。 有关 Unicode 字符类的详细信息，请参阅 [Unicode 标准 5.2 字符属性](http://www.unicode.org/versions/Unicode5.2.0/ch04.pdf)。

\p{X}，其中“X”是 Unicode 数字。

`\p{Lu}` 匹配“Thomas Doe”中的“T”和“D”

[与字边界匹配](https://learn.microsoft.com/zh-cn/dotnet/standard/base-types/anchors-in-regular-expressions#word-boundary-b)

\b（在字符类外部，`\b` 指定字边界，而在字符类内部，`\b` 指定退格符。）

`\bin` 匹配“inside”中的“in”，但在“pinto”中未找到匹配项

与换行符（即新行后跟回车）相匹配

\r?\n

仅当“End”是一行的最后一个字符串，且“Begin”是下一行的第一个字符串时，`End\r?\nBegin` 才匹配“End”和“Begin”

与任何[单词字符](https://learn.microsoft.com/zh-cn/dotnet/standard/base-types/character-classes-in-regular-expressions#word-character-w)匹配

\w

`a\wd` 匹配“add”和“a1d”，但不匹配“a d”

与任何[空格字符](https://learn.microsoft.com/zh-cn/dotnet/standard/base-types/character-classes-in-regular-expressions#whitespace-character-s)匹配

\s

`Public\sInterface` 匹配词组“Public Interface”

与任何[十进制数字字符](https://learn.microsoft.com/zh-cn/dotnet/standard/base-types/character-classes-in-regular-expressions#decimal-digit-character-d)匹配

\d

`\d` 匹配“wd40”中的“4”和“0”。

`\b0[xX]([0-9a-fA-F]+)\b` 是一个组合部分运算符和构造来匹配十六进制数字的示例正则表达式。 该表达式匹配“0xc67f”，但不匹配“0xc67g”。

 提示




## 🍔正则

### 引号内字符串
```
匹配引号之内
`(.*?)`\n\n
```

### 火车车次
```javascript
/^[GCDZTSPKXLY1-9]\d{1,4}$/
```

### 手机机身码(IMEI)
```javascript
/^\d{15,17}$/
```

### 必须带端口号的网址(或ip)
```javascript
/^((ht|f)tps?:\/\/)?[\w-]+(\.[\w-]+)+:\d{1,5}\/?$/
```

### 网址(URL)
```javascript
/^(((ht|f)tps?):\/\/)?([^!@#$%^&*?.\s-]([^!@#$%^&*?.\s]{0,63}[^!@#$%^&*?.\s])?\.)+[a-z]{2,6}\/?/
```

### 统一社会信用代码
```javascript
/^[0-9A-HJ-NPQRTUWXY]{2}\d{6}[0-9A-HJ-NPQRTUWXY]{10}$/
```

### 统一社会信用代码(宽松匹配)(15位/18位/20位数字/字母)
```javascript
/^(([0-9A-Za-z]{15})|([0-9A-Za-z]{18})|([0-9A-Za-z]{20}))$/
```

### 迅雷链接
```javascript
/^thunderx?:\/\/[a-zA-Z\d]+=$/
```

### ed2k链接(宽松匹配)
```javascript
/^ed2k:\/\/\|file\|.+\|\/$/
```

### 磁力链接(宽松匹配)
```javascript
/^magnet:\?xt=urn:btih:[0-9a-fA-F]{40,}.*$/
```

### 子网掩码(不包含 0.0.0.0)
```javascript
/^(254|252|248|240|224|192|128)\.0\.0\.0|255\.(254|252|248|240|224|192|128|0)\.0\.0|255\.255\.(254|252|248|240|224|192|128|0)\.0|255\.255\.255\.(255|254|252|248|240|224|192|128|0)$/
```

### linux"隐藏文件"路径
```javascript
/^\/(?:[^/]+\/)*\.[^/]*/
```

### linux文件夹路径
```javascript
/^\/(?:[^/]+\/)*$/
```

### linux文件路径
```javascript
/^\/(?:[^/]+\/)*[^/]+$/
```

### window"文件夹"路径
```javascript
/^[a-zA-Z]:\\(?:\w+\\?)*$/
```

### window下"文件"路径
```javascript
/^[a-zA-Z]:\\(?:\w+\\)*\w+\.\w+$/
```

### 股票代码(A股)
```javascript
/^(s[hz]|S[HZ])(000[\d]{3}|002[\d]{3}|300[\d]{3}|600[\d]{3}|60[\d]{4})$/
```

### 大于等于0, 小于等于150, 支持小数位出现5, 如145.5, 用于判断考卷分数
```javascript
/^150$|^(?:\d|[1-9]\d|1[0-4]\d)(?:\.5)?$/
```

### html注释
```javascript
/<!--[\s\S]*?-->/g
```

### md5格式(32位)
```javascript
/^[a-fA-F0-9]{32}$/
```

### GUID/UUID
```javascript
/^[a-f\d]{4}(?:[a-f\d]{4}-){4}[a-f\d]{12}$/i
```

### 版本号(version)格式必须为X.Y.Z
```javascript
/^\d+(?:\.\d+){2}$/
```

### 视频(video)链接地址（视频格式可按需增删）
```javascript
/^https?:\/\/(.+\/)+.+(\.(swf|avi|flv|mpg|rm|mov|wav|asf|3gp|mkv|rmvb|mp4))$/i
```

### 图片(image)链接地址（图片格式可按需增删）
```javascript
/^https?:\/\/(.+\/)+.+(\.(gif|png|jpg|jpeg|webp|svg|psd|bmp|tif))$/i
```

### 24小时制时间（HH:mm:ss）
```javascript
/^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d$/
```

### 12小时制时间（hh:mm:ss）
```javascript
/^(?:1[0-2]|0?[1-9]):[0-5]\d:[0-5]\d$/
```

### base64格式
```javascript
/^\s*data:(?:[a-z]+\/[a-z0-9-+.]+(?:;[a-z-]+=[a-z0-9-]+)?)?(?:;base64)?,([a-z0-9!$&',()*+;=\-._~:@/?%\s]*?)\s*$/i
```

### 数字/货币金额（支持负数、千分位分隔符）
```javascript
/^-?\d+(,\d{3})*(\.\d{1,2})?$/
```

### 数字/货币金额 (只支持正数、不支持校验千分位分隔符)
```javascript
/(?:^[1-9]([0-9]+)?(?:\.[0-9]{1,2})?$)|(?:^(?:0)$)|(?:^[0-9]\.[0-9](?:[0-9])?$)/
```

### 银行卡号（10到30位, 覆盖对公/私账户, 参考[微信支付](https://pay.weixin.qq.com/wiki/doc/api/xiaowei.php?chapter=22_1)）
```javascript
/^[1-9]\d{9,29}$/
```

### 中文姓名
```javascript
/^(?:[\u4e00-\u9fa5·]{2,16})$/
```

### 英文姓名
```javascript
/(^[a-zA-Z][a-zA-Z\s]{0,20}[a-zA-Z]$)/
```

### 车牌号(新能源)
```javascript
/^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领][A-HJ-NP-Z](?:((\d{5}[A-HJK])|([A-HJK][A-HJ-NP-Z0-9][0-9]{4}))|[A-HJ-NP-Z0-9]{4}[A-HJ-NP-Z0-9挂学警港澳])$/
```

### 车牌号(非新能源)
```javascript
/^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领][A-HJ-NP-Z][A-HJ-NP-Z0-9]{4}[A-HJ-NP-Z0-9挂学警港澳]$/
```

### 车牌号(新能源+非新能源)
```javascript
/^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领][A-HJ-NP-Z][A-HJ-NP-Z0-9]{4,5}[A-HJ-NP-Z0-9挂学警港澳]$/
```

### 手机号(mobile phone)中国(严谨), 根据工信部2019年最新公布的手机号段
```javascript
/^(?:(?:\+|00)86)?1(?:(?:3[\d])|(?:4[5-79])|(?:5[0-35-9])|(?:6[5-7])|(?:7[0-8])|(?:8[\d])|(?:9[189]))\d{8}$/
```

### 手机号(mobile phone)中国(宽松), 只要是13,14,15,16,17,18,19开头即可
```javascript
/^(?:(?:\+|00)86)?1[3-9]\d{9}$/
```

### 手机号(mobile phone)中国(最宽松), 只要是1开头即可, 如果你的手机号是用来接收短信, 优先建议选择这一条
```javascript
/^(?:(?:\+|00)86)?1\d{10}$/
```

### 日期(宽松)
```javascript
/^\d{1,4}(-)(1[0-2]|0?[1-9])\1(0?[1-9]|[1-2]\d|30|31)$/
```

### 日期(严谨, 支持闰年判断)
```javascript
/^(([0-9]{3}[1-9]|[0-9]{2}[1-9][0-9]{1}|[0-9]{1}[1-9][0-9]{2}|[1-9][0-9]{3})-(((0[13578]|1[02])-(0[1-9]|[12][0-9]|3[01]))|((0[469]|11)-(0[1-9]|[12][0-9]|30))|(02-(0[1-9]|[1][0-9]|2[0-8]))))|((([0-9]{2})(0[48]|[2468][048]|[13579][26])|((0[48]|[2468][048]|[3579][26])00))-02-29)$/
```

### 中国省
```javascript
/^浙江|上海|北京|天津|重庆|黑龙江|吉林|辽宁|内蒙古|河北|新疆|甘肃|青海|陕西|宁夏|河南|山东|山西|安徽|湖北|湖南|江苏|四川|贵州|云南|广西|西藏|江西|广东|福建|台湾|海南|香港|澳门$/
```

### 可以被moment转化成功的时间 YYYYMMDD HH:mm:ss
```javascript
/^\d{4}([/:-\S])(1[0-2]|0?[1-9])\1(0?[1-9]|[1-2]\d|30|31) (?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d$/
```

### email(邮箱)
```javascript
/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
```

### 座机(tel phone)电话(国内),如: 0341-86091234
```javascript
/^(?:(?:\d{3}-)?\d{8}|^(?:\d{4}-)?\d{7,8})(?:-\d+)?$/
```

### 身份证号(1代,15位数字)
```javascript
/^[1-9]\d{7}(?:0\d|10|11|12)(?:0[1-9]|[1-2][\d]|30|31)\d{3}$/
```

### 身份证号(2代,18位数字),最后一位是校验位,可能为数字或字符X
```javascript
/^[1-9]\d{5}(?:18|19|20)\d{2}(?:0[1-9]|10|11|12)(?:0[1-9]|[1-2]\d|30|31)\d{3}[\dXx]$/
```

### 身份证号, 支持1/2代(15位/18位数字)
```javascript
/^\d{6}((((((19|20)\d{2})(0[13-9]|1[012])(0[1-9]|[12]\d|30))|(((19|20)\d{2})(0[13578]|1[02])31)|((19|20)\d{2})02(0[1-9]|1\d|2[0-8])|((((19|20)([13579][26]|[2468][048]|0[48]))|(2000))0229))\d{3})|((((\d{2})(0[13-9]|1[012])(0[1-9]|[12]\d|30))|((\d{2})(0[13578]|1[02])31)|((\d{2})02(0[1-9]|1\d|2[0-8]))|(([13579][26]|[2468][048]|0[048])0229))\d{2}))(\d|X|x)$/
```

### 护照（包含香港、澳门）
```javascript
/(^[EeKkGgDdSsPpHh]\d{8}$)|(^(([Ee][a-fA-F])|([DdSsPp][Ee])|([Kk][Jj])|([Mm][Aa])|(1[45]))\d{7}$)/
```

### 帐号是否合法(字母开头，允许5-16字节，允许字母数字下划线组合
```javascript
/^[a-zA-Z]\w{4,15}$/
```

### 中文/汉字
```javascript
/^(?:[\u3400-\u4DB5\u4E00-\u9FEA\uFA0E\uFA0F\uFA11\uFA13\uFA14\uFA1F\uFA21\uFA23\uFA24\uFA27-\uFA29]|[\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879][\uDC00-\uDFFF]|\uD869[\uDC00-\uDED6\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF34\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0])+$/
```

### 小数
```javascript
/^\d+\.\d+$/
```

### 只包含数字
```javascript
/^\d+$/
```

### html标签(宽松匹配)
```javascript
/<(\w+)[^>]*>(.*?<\/\1>)?/
```

### 匹配中文汉字和中文标点
```javascript
/[\u4e00-\u9fa5|\u3002|\uff1f|\uff01|\uff0c|\u3001|\uff1b|\uff1a|\u201c|\u201d|\u2018|\u2019|\uff08|\uff09|\u300a|\u300b|\u3008|\u3009|\u3010|\u3011|\u300e|\u300f|\u300c|\u300d|\ufe43|\ufe44|\u3014|\u3015|\u2026|\u2014|\uff5e|\ufe4f|\uffe5]/
```

### qq号格式正确
```javascript
/^[1-9][0-9]{4,10}$/
```

### 数字和字母组成
```javascript
/^[A-Za-z0-9]+$/
```

### 英文字母
```javascript
/^[a-zA-Z]+$/
```

### 小写英文字母组成
```javascript
/^[a-z]+$/
```

### 大写英文字母
```javascript
/^[A-Z]+$/
```

### 密码强度校验，最少6位，包括至少1个大写字母，1个小写字母，1个数字，1个特殊字符
```javascript
/^\S*(?=\S{6,})(?=\S*\d)(?=\S*[A-Z])(?=\S*[a-z])(?=\S*[!@#$%^&*? ])\S*$/
```

### 用户名校验，4到16位（字母，数字，下划线，减号）
```javascript
/^[a-zA-Z0-9_-]{4,16}$/
```

### ip-v4[:端口]
```javascript
/^((\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.){3}(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])(?::(?:[0-9]|[1-9][0-9]{1,3}|[1-5][0-9]{4}|6[0-4][0-9]{3}|65[0-4][0-9]{2}|655[0-2][0-9]|6553[0-5]))?$/
```

### ip-v6[:端口]
```javascript
/(^(?:(?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4})|(([0-9A-Fa-f]{1,4}:){6}:[0-9A-Fa-f]{1,4})|(([0-9A-Fa-f]{1,4}:){5}:([0-9A-Fa-f]{1,4}:)?[0-9A-Fa-f]{1,4})|(([0-9A-Fa-f]{1,4}:){4}:([0-9A-Fa-f]{1,4}:){0,2}[0-9A-Fa-f]{1,4})|(([0-9A-Fa-f]{1,4}:){3}:([0-9A-Fa-f]{1,4}:){0,3}[0-9A-Fa-f]{1,4})|(([0-9A-Fa-f]{1,4}:){2}:([0-9A-Fa-f]{1,4}:){0,4}[0-9A-Fa-f]{1,4})|(([0-9A-Fa-f]{1,4}:){6}((\b((25[0-5])|(1\d{2})|(2[0-4]\d)|(\d{1,2}))\b)\.){3}(\b((25[0-5])|(1\d{2})|(2[0-4]\d)|(\d{1,2}))\b))|(([0-9A-Fa-f]{1,4}:){0,5}:((\b((25[0-5])|(1\d{2})|(2[0-4]\d)|(\d{1,2}))\b)\.){3}(\b((25[0-5])|(1\d{2})|(2[0-4]\d)|(\d{1,2}))\b))|(::([0-9A-Fa-f]{1,4}:){0,5}((\b((25[0-5])|(1\d{2})|(2[0-4]\d)|(\d{1,2}))\b)\.){3}(\b((25[0-5])|(1\d{2})|(2[0-4]\d)|(\d{1,2}))\b))|([0-9A-Fa-f]{1,4}::([0-9A-Fa-f]{1,4}:){0,5}[0-9A-Fa-f]{1,4})|(::([0-9A-Fa-f]{1,4}:){0,6}[0-9A-Fa-f]{1,4})|(([0-9A-Fa-f]{1,4}:){1,7}:))$)|(^\[(?:(?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4})|(([0-9A-Fa-f]{1,4}:){6}:[0-9A-Fa-f]{1,4})|(([0-9A-Fa-f]{1,4}:){5}:([0-9A-Fa-f]{1,4}:)?[0-9A-Fa-f]{1,4})|(([0-9A-Fa-f]{1,4}:){4}:([0-9A-Fa-f]{1,4}:){0,2}[0-9A-Fa-f]{1,4})|(([0-9A-Fa-f]{1,4}:){3}:([0-9A-Fa-f]{1,4}:){0,3}[0-9A-Fa-f]{1,4})|(([0-9A-Fa-f]{1,4}:){2}:([0-9A-Fa-f]{1,4}:){0,4}[0-9A-Fa-f]{1,4})|(([0-9A-Fa-f]{1,4}:){6}((\b((25[0-5])|(1\d{2})|(2[0-4]\d)|(\d{1,2}))\b)\.){3}(\b((25[0-5])|(1\d{2})|(2[0-4]\d)|(\d{1,2}))\b))|(([0-9A-Fa-f]{1,4}:){0,5}:((\b((25[0-5])|(1\d{2})|(2[0-4]\d)|(\d{1,2}))\b)\.){3}(\b((25[0-5])|(1\d{2})|(2[0-4]\d)|(\d{1,2}))\b))|(::([0-9A-Fa-f]{1,4}:){0,5}((\b((25[0-5])|(1\d{2})|(2[0-4]\d)|(\d{1,2}))\b)\.){3}(\b((25[0-5])|(1\d{2})|(2[0-4]\d)|(\d{1,2}))\b))|([0-9A-Fa-f]{1,4}::([0-9A-Fa-f]{1,4}:){0,5}[0-9A-Fa-f]{1,4})|(::([0-9A-Fa-f]{1,4}:){0,6}[0-9A-Fa-f]{1,4})|(([0-9A-Fa-f]{1,4}:){1,7}:))\](?::(?:[0-9]|[1-9][0-9]{1,3}|[1-5][0-9]{4}|6[0-4][0-9]{3}|65[0-4][0-9]{2}|655[0-2][0-9]|6553[0-5]))?$)/i
```

### 16进制颜色
```javascript
/^#?([a-fA-F0-9]{6}|[a-fA-F0-9]{3})$/
```

### 微信号(wx)，6至20位，以字母开头，字母，数字，减号，下划线
```javascript
/^[a-zA-Z][-_a-zA-Z0-9]{5,19}$/
```

### 邮政编码(中国)
```javascript
/^(0[1-7]|1[0-356]|2[0-7]|3[0-6]|4[0-7]|5[1-7]|6[1-7]|7[0-5]|8[013-6])\d{4}$/
```

### 中文和数字
```javascript
/^((?:[\u3400-\u4DB5\u4E00-\u9FEA\uFA0E\uFA0F\uFA11\uFA13\uFA14\uFA1F\uFA21\uFA23\uFA24\uFA27-\uFA29]|[\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879][\uDC00-\uDFFF]|\uD869[\uDC00-\uDED6\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF34\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0])|(\d))+$/
```

### 不能包含字母
```javascript
/^[^A-Za-z]*$/
```

### java包名
```javascript
/^([a-zA-Z_]\w*)+([.][a-zA-Z_]\w*)+$/
```

### mac地址
```javascript
/^((([a-f0-9]{2}:){5})|(([a-f0-9]{2}-){5}))[a-f0-9]{2}$/i
```

### 匹配连续重复的字符
```javascript
/(.)\1+/
```

### 数字和英文字母组成，并且同时含有数字和英文字母
```javascript
/^(?=.*[a-zA-Z])(?=.*\d).+$/
```

### 香港身份证 
```javascript
/^[a-zA-Z]\d{6}\([\dA]\)$/
```

### 澳门身份证 
```javascript
/^[1|5|7]\d{6}\(\d\)$/
```

### 台湾身份证 
```javascript
/^[a-zA-Z][0-9]{9}$/
```

### 大写字母，小写字母，数字，特殊符号 `@#$%^&*`~()-+=` 中任意3项密码
```javascript
/^(?![a-zA-Z]+$)(?![A-Z0-9]+$)(?![A-Z\W_!@#$%^&*`~()-+=]+$)(?![a-z0-9]+$)(?![a-z\W_!@#$%^&*`~()-+=]+$)(?![0-9\W_!@#$%^&*`~()-+=]+$)[a-zA-Z0-9\W_!@#$%^&*`~()-+=]/
```

### ASCII码表中的全部的特殊字符
```javascript
/[\x21-\x2F\x3A-\x40\x5B-\x60\x7B-\x7E]+/
```

### 正整数，不包含0
```javascript
/^\+?[1-9]\d*$/
```

### 负整数，不包含0
```javascript
/^-[1-9]\d*$/
```

### 整数
```javascript
/^(?:0|(?:-?[1-9]\d*))$/
```

### 浮点数
```javascript
/^(-?[1-9]\d*\.\d+|-?0\.\d*[1-9]\d*|0\.0+)$/
```

### 浮点数(严格)
```javascript
/^(-?[1-9]\d*\.\d+|-?0\.\d*[1-9])$/
```

### email(支持中文邮箱)
```javascript
/^[A-Za-z0-9\u4e00-\u9fa5]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/
```

### 域名(非网址, 不包含协议)
```javascript
/^([0-9a-zA-Z-]{1,}\.)+([a-zA-Z]{2,})$/
```

---

>
> 🧭 **继续探索**：[入门教程](/posts/start-here/) · [免费课程总览](/course/)

