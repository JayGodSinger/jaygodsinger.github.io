---
title: 'Markdown 笔记'
published: 2025-03-14
description: "Markdown 基础学习笔记：标题、列表、链接、图片与代码块常用写法整理。"
image: "/assets/images/avatar.avif"
tags: []
category: Markdown
lang: "zh-CN"
---

# Markdown 笔记



![](https://pandao.github.io/editor.md/images/logos/editormd-logo-180x180.png)
![](https://img.shields.io/github/stars/pandao/editor.md.svg) ![](https://img.shields.io/github/forks/pandao/editor.md.svg) ![](https://img.shields.io/github/tag/pandao/editor.md.svg) ![](https://img.shields.io/github/release/pandao/editor.md.svg) ![](https://img.shields.io/github/issues/pandao/editor.md.svg) ![](https://img.shields.io/bower/v/editor.md.svg)

- 支持“标准”Markdown / CommonMark和Github风格的语法，也可变身为代码编辑器；
- 支持实时预览、图片（跨域）上传、预格式文本/代码/表格插入、代码折叠、搜索替换、只读模式、自定义样式主题和多语言语法高亮等功能；
- 支持ToC（Table of Contents）、Emoji表情、Task lists、@链接等Markdown扩展语法；
- 支持TeX科学公式（基于KaTeX）、流程图 Flowchart 和 时序图 Sequence Diagram;
- 支持识别和解析HTML标签，自定义过滤标签解析，具有可靠的安全性和几乎无限的扩展性；
- 支持 AMD / CMD 模块化加载（支持 Require.js & Sea.js），并且支持自定义扩展插件；
- 兼容主流的浏览器（IE8+）和Zepto.js，且支持iPad等平板设备；
- 支持自定义主题样式；

**目录 (Table of Contents)**

[TOCM]

[TOC]

----

~~删除线~~ <s>删除线（开启识别HTML标签时）</s>
*斜体字*      _斜体字_
**粗体**  __粗体__
***粗斜体*** ___粗斜体___

上标：X<sub>2</sub>，下标：O<sup>2</sup>

**缩写(同HTML的abbr标签)**

> 即更长的单词或短语的缩写形式，前提是开启识别HTML标签时，已默认开启

The <abbr title="Hyper Text Markup Language">HTML</abbr> specification is maintained by the <abbr title="World Wide Web Consortium">W3C</abbr>.

## 引用
Blockquotes

> 引用文本 Blockquotes

引用的行内混合 Blockquotes
                    
> 引用：如果想要插入空白换行`即<br />标签`，在插入处先键入两个以上的空格然后回车即可，[普通链接](http://localhost/)。

## 锚点与链接
Links

[普通链接](http://localhost/)

[普通链接带标题](http://localhost/ "普通链接带标题")

直接链接：<https://github.com>

[锚点链接][anchor-id] 

[anchor-id]: http://www.this-anchor-link.com/

GFM a-tail link @pandao

> @pandao

## 多语言代码高亮

### 行内代码 Inline code

执行命令：`npm install marked`

### 缩进风格

即缩进四个空格，也做为实现类似`<pre>`预格式化文本(Preformatted Text)的功能。

    <?php
        echo "Hello world!";
    ?>
    
预格式化文本：

    | First Header  | Second Header |
    | ------------- | ------------- |
    | Content Cell  | Content Cell  |
    | Content Cell  | Content Cell  |

### JS代码　

```javascript
function test(){
	console.log("Hello world!");
}
 
(function(){
    var box = function(){
        return box.fn.init();
    };

    box.prototype = box.fn = {
        init : function(){
            console.log('box.init()');

			return this;
        },

		add : function(str){
			alert("add", str);

			return this;
		},

		remove : function(str){
			alert("remove", str);

			return this;
		}
    };
    
    box.fn.init.prototype = box.fn;
    
    window.box =box;
})();

var testBox = box();
testBox.add("jQuery").remove("jQuery");
```

### HTML代码
HTML codes

```html
<!DOCTYPE html>
<html>
    <head>
        <mate charest="utf-8" />
        <title>Hello world!</title>
    </head>
    <body>
        <h1>Hello world!</h1>
    </body>
</html>
```

## 图片 Images

Image:
![](https://pandao.github.io/editor.md/examples/images/4.jpg)

> Follow your heart.

![](https://pandao.github.io/editor.md/examples/images/8.jpg)

> 图为：厦门白城沙滩

图片加链接 (Image + Link)：

[![](https://pandao.github.io/editor.md/examples/images/7.jpg)](https://pandao.github.io/editor.md/examples/images/7.jpg "李健首张专辑《似水流年》封面")

> 图为：李健首张专辑《似水流年》封面
                
----

## 列表 Lists

### 无序列表（减号）Unordered Lists (-)
- 列表一
- 列表二
- 列表三

### 无序列表（星号）Unordered Lists (*)
* 列表一
* 列表二
* 列表三

### 无序列表（加号和嵌套）Unordered Lists (+)
+ 列表一
+ 列表二
    + 列表二-1
    + 列表二-2
    + 列表二-3
+ 列表三
    * 列表一
    * 列表二
    * 列表三

### 有序列表 Ordered Lists (-)
1. 第一行
2. 第二行
3. 第三行

### GFM task list
- [x] GFM task list 1
- [x] GFM task list 2
- [ ] GFM task list 3
    - [ ] GFM task list 3-1
    - [ ] GFM task list 3-2
    - [ ] GFM task list 3-3
- [ ] GFM task list 4
    - [ ] GFM task list 4-1
    - [ ] GFM task list 4-2

- [ ] 未勾选
- [x] 已勾选

----

## 绘制表格 Tables

| 项目  |    价格 | 数量  |
| --- | ----: | :-: |
| 计算机 | $1600 |  5  |
| 手机  |   $12 | 12  |
| 管线  |    $1 | 234 |
                    
First Header  | Second Header
------------- | -------------
Content Cell  | Content Cell
Content Cell  | Content Cell 

| First Header  | Second Header |
| ------------- | ------------- |
| Content Cell  | Content Cell  |
| Content Cell  | Content Cell  |

| Function name | Description                    |
| ------------- | ------------------------------ |
| `help()`      | Display the help window.       |
| `destroy()`   | **Destroy your computer!**     |

| Left-Aligned  | Center Aligned  | Right Aligned |
| :------------ |:---------------:| -----:|
| col 3 is      | some wordy text | $1600 |
| col 2 is      | centered        |   $12 |
| zebra stripes | are neat        |    $1 |

| Item      | Value |
| --------- | -----:|
| Computer  | $1600 |
| Phone     |   $12 |
| Pipe      |    $1 |
                
----

## 特殊符号
HTML Entities Codes

&copy; &  &uml; &trade; &iexcl; &pound;
&amp; &lt; &gt; &yen; &euro; &reg; &plusmn; &para; &sect; &brvbar; &macr; &laquo; &middot; 

X&sup2; Y&sup3; &frac34; &frac14;  &times;  &divide;   &raquo;

18&ordm;C  &quot;  &apos;

## Emoji表情
:smiley:

MarkDown表情

### emoji表情图标
😀 😃 🥰 😍 😘
❤️ ✨⭐ ❗❓❕❔ 
✊✌️ ✋✋ ☝️ 👏 🤝
☀️ ☔ ☁️ ❄️ ⛄ ⚡ ⛅
☎️ ☎️ ⌛ ⏳ ⏰ ⌚ ➿ ✉️ ✉️ ✂️ ✒️ ✏️ ⚽ ⚾️ ⛳ ♠️ ♥️ ♣️ ♦️ ☕
⛪ ⛺ ⛲ ⛵ ⛵ ⚓ ✈️ ⛽ ⚠️ ♨️
1️⃣ 2️⃣ 3️⃣ 4️⃣ 5️⃣ 6️⃣ 7️⃣ 8️⃣ 9️⃣ 0️⃣ 
#️⃣ ◀️ ⬇️ ▶️ ⬅️ ↙️ ↘️ ➡️ ⬆️ ↖️ ↗️
⏬ ⏫ ⤵️ ⤴️ ↩️ ↪️ ↔️ ↕️ ⏪ ⏩ ℹ️ ️ ️ ️
♿ ㊙️ ㊗️ Ⓜ️ ⛔ ✳️ ❇️ ✴️
♈ ♉ ♊ ♋ ♌ ♍ ♎ ♏ ♐ ♑ ♒ ♓ ⛎
❎ ️ ️ ️ ♻️ ©️ ®️ ™️ ❌ ❗ ‼️ ⁉️ ⭕ ✖️ ➕ ➖ ➗ ✔️
☑️ ➰ 〰️ 〽️ ▪️ ▫️ ◾ ◽ ◼️ ◻️ ⬛ ⬜ ✅ ⚫ ⚪

-   [People](https://blog.csdn.net/luo15242208310/article/details/114530777#People_4)
-   [Nature](https://blog.csdn.net/luo15242208310/article/details/114530777#Nature_73)
-   [Objects](https://blog.csdn.net/luo15242208310/article/details/114530777#Objects_116)
-   [Places](https://blog.csdn.net/luo15242208310/article/details/114530777#Places_207)
-   [Symbols](https://blog.csdn.net/luo15242208310/article/details/114530777#Symbols_247)

参考：[https://gist.github.com/rxaviers/7360908](https://gist.github.com/rxaviers/7360908)


### People
😄 😆 😊 😃☺️😏
😍 😘 😚 😳 😌 😆 😁 😉 😜 😝 😀 😗 😙 😛 😴 😟 😦 😧 😮 😬 😕 😯 😑 😒 😅 😓
😥 😩 😔 😞 😖 😨 😰 😣 😢 😭 😂 😲 😱 😫 😠 😡 😤 😪 😋 😷 😎 😵 
👿 😈 😐 😶 😇 👽 💛 💙 💜 ❤️ 💚 💔 💓 💗 💕 💞 💘 💖 ✨ ⭐️ 🌟 💫 💥 💥 💢 ❗️
❓ ❕ ❔ 💤 💨 💦 🎶 🎵 🔥 💩 💩 💩 👍 👍 👎 👎 👌 👊 👊 ✊ ✌️ 👋 ✋ ✋ 👐 ☝️
👇 👈 👉 🙌 🙏 👆 👏 💪 🤘 🖕 🚶 🏃 🏃 👫 👪 👬 👭 💃 👯 🙆 🙅 💁 🙋 👰 🙎 🙍
🙇 💑 💆 💇 💅 👦 👧 👩 👨 👶 👵 👴 👱 👲 👳 👷 👮 👼 👸 😺 😸 😻 
😽 😼 🙀 😿 😹 😾 👹 👺 🙈 🙉 🙊 💂 💀 🐾 👄 💋 💧 👂 👀 👃 👅 💌 👤 👥 💬 💭


### Nature
☀️ ☔️ ☁️ ❄️ ⛄️ ⚡️ 🌀 🌁 🌊 🐱 🐶 🐭 🐹 🐰 🐺 🐸 🐯 🐨 🐻 🐷 🐽 🐮 🐗 🐵 🐒 🐴 
🐎 🐫 🐑 🐘 🐼 🐍 🐦 🐤 🐥 🐣 🐔 🐧 🐢 🐛 🐝 🐜 🐞 🐌 🐙 🐠 🐟 🐳 🐋 🐬 🐄 🐏
🐀 🐃 🐅 🐇 🐉 🐐 🐓 🐕 🐖 🐁 🐂 🐲 🐡 🐊 🐪 🐆 🐈 🐩 🐾 💐 🌸 🌷 🍀 🌹 🌻 🌺
🍁 🍃 🍂 🌿 🍄 🌵 🌴 🌲 🌳 🌰 🌱 🌼 🌾 🐚 🌐 🌞 🌝 🌚 🌑 🌒 🌓 🌔 🌕 🌖 🌗 🌘
🌜 🌛 🌔 🌍 🌎 🌏 🌋 🌌 ⛅️ :octocat: :squirrel: 

### Objects
🎍 💝 🎎 🎒 🎓 🎏 🎆 🎇 🎐 🎑 🎃 👻 🎅 🎄 🎁 🔔 🔕 🎋 🎉 🎊 🎈 🔮 💿 📀 💾 📷
📹 🎥 💻 📺 📱 ☎️ ☎️ 📞 📟 📠 💽 📼 🔉 🔈 🔇 📢 📣 ⌛️ ⏳ ⏰ ⌚️ 📻 📡 ➿ 🔍 🔎
🔓 🔒 🔏 🔐 🔑 💡 🔦 🔆 🔅 🔌 🔋 📲 ✉️ 📫 📮 🛀 🛁 🚿 🚽 🔧 🔩 🔨 💺 💰 💴 💵
💷 💶 💳 💸 📧 📥 📤 ✉️ 📨 📯 📪 📬 📭 🚪 🚬 💣 🔫 🔪 💊 💉 📄 📃 📑 📊 📈 📉
📜 📋 📆 📅 📇 📁 📂 ✂️ 📌 📎 ✒️ ✏️ 📏 📐 📕 📗 📘 📙 📓 📔 📒 📚 🔖 📛 🔬 🔭
📰 🏈 🏀 ⚽️ ⚾️ 🎾 🎱 🏉 🎳 ⛳️ 🚵 🚴 🏇 🏂 🏊 🏄 🎿 ♠️ ♥️ ♣️ ♦️ 💎 💍 🏆 🎼 🎹 🎻 
👾 🎮 🃏 🎴 🎲 🎯 🀄️ 🎬 📝 📝 📖 🎨 🎤 🎧 🎺 🎷 🎸 👞 👡 👠 💄 👢 👕 👕 👔 👚
👗 🎽 👖 👘 👙 🎀 🎩 👑 👒 👞 🌂 💼 👜 👝 👛 👓 🎣 ☕️ 🍵 🍶 🍼 🍺 🍻 🍸 🍹 🍷
🍴 🍕 🍔 🍟 🍗 🍖 🍝 🍛 🍤 🍱 🍣 🍥 🍙 🍘 🍚 🍜 🍲 🍢 🍡 🥚 🍞 🍩 🍮 🍦 🍨 🍧
🎂 🍰 🍪 🍫 🍬 🍭 🍯 🍎 🍏 🍊 🍋 🍒 🍇 🍉 🍓 🍑 🍈 🍌 🍐 🍍 🍠 🍆 🍅 🌽

### Places
🏠 🏡 🏫 🏢 🏣 🏥 🏦 🏪 🏩 🏨 💒 ⛪️ 🏬 🏤 🌇 🌆 🏯 🏰 ⛺️ 🏭 🗼 🗾 🗻 🌄 🌅 🌠
🗽 🌉 🎠 🌈 🎡 ⛲️ 🎢 🚢 🚤 ⛵️ ⛵️ 🚣 ⚓️ 🚀 ✈️ 🚁 🚂 🚊 🚞 🚲 🚡 🚟 🚠 🚜 🚙 🚘
🚗 🚗 🚕 🚖 🚛 🚌 🚍 🚨 🚓 🚔 🚒 🚑 🚐 🚚 🚋 🚉 🚆 🚅 🚄 🚈 🚝 🚃 🚎 🎫 ⛽️ 🚦
🚥 ⚠️ 🚧 🔰 🏧 🎰 🚏 💈 ♨️ 🏁 🎌 🏮 🗿 🎪 🎭 📍 🚩 🇯🇵 🇰🇷 🇨🇳 🇺🇸 🇫🇷 🇪🇸 🇮🇹 🇷🇺 🇬🇧 🇬🇧 🇩🇪 

### Symbols
1️⃣ 2️⃣ 3️⃣ 4️⃣ 5️⃣ 6️⃣ 7️⃣ 8️⃣ 9️⃣ 🔟 🔢 0️⃣ #️⃣ 🔣 ◀️ ⬇️ ▶️ ⬅️ 🔠 🔡 🔤 ↙️ ↘️ ➡️ ⬆️ ↖️ ↗️ ⏬ ⏫ 🔽 ⤵️
⤴️ ↩️ ↪️ ↔️ ↕️ 🔼 🔃 🔄 ⏪ ⏩ ℹ️ 🆗 🔀 🔁 🔂 🆕 🔝 🆙 🆒 🆓 🆖 🎦 🈁 📶 :u5272: :u
5408: :u55b6: :u6307: :u6708: :u6709: 🈵 :u7121: :u7533: :u7a7a: :u7981: 🈂️ 🚻 🚹 🚺 🚼 🚭 
🅿️ ♿️ 🚇 🛄 🉑 🚾 🚰 🚮 ㊙️ ㊗️ Ⓜ️ 🛂 🛅 🛃 🉐 🆑 🆘 🆔 🚫 🔞 📵 🚯 🚱 🚳 🚷 🚸
⛔️ ✳️ ✴️ 💟 🆚 📳 📴 💹 💱 ♈️ ♉️ ♊️ ♋️ ♌️ ♍️ ♎️ ♏️ ♐️ ♑️ ♒️ ♓️ ⛎ 🔯 ❎ 🅰️ 🅱️
🆎 🅾️ 💠 ♻️ 🔚 🔛 🔜 🕐 🕜 🕙 🕥 🕚 🕦 🕛 🕧 🕑 🕝 🕒 🕞 🕓 🕟 🕔 🕠 🕕 🕡 🕖
🕢 🕗 🕣 🕘 🕤 💲 ©️ ®️ ™️ ❌ ❗️ ‼️ ⁉️ ⭕️ ✖️ ➕ ➖ ➗ 💮 💯 ✔️ ☑️ 🔘 🔗 ➰ 〰️ 〽️ 
🔱 :black_square: :white_square: ✅ 🔲 🔳 ⚫️ ⚪️ 🔴 🔵 🔷 🔶 🔹 🔸 🔺 🔻 :shipit: `:shipit:`

❌ ::
### 人物
😄😆😊😃☺️😏😍😘😚😳😌
😆😁😉😜😝😀😗😙😛😴😟😦
😧😮😬😕😯😑😒😅😓😥😩😔
😞😖😨😰😣😢😭😂😲😱😫
😠😡😤😪😋😷😎😵👿😈😐😶
😇👽💛💙💜❤️💚💔💓💗💕💞
💘💖✨⭐🌟💫💥💥💢❗❓❕
❔💤💨💦🎶🎵🔥💩💩💩👍👍
👎👎👌👊👊✊✌️👋✋✋👐☝️
👇👈👉🙌🙏👆👏💪🤘🖕🚶🏃
🏃👫👪👬👭💃👯🙆‍♀️🙅💁🙋👰‍♀️
🙇💏💑💆💇💅👦👧👩👨👶👵👴
👲👳‍♂️👷👮👼👸😺😸😻😽😼
🙀😿😹😾👹👺🙈🙉🙊💂‍♂️💀🐾
👄💋💧👂👀👃👅💌👤👥💬💭

### 自然

☀️☔☁️❄️⛄⚡🌀🌁🌊🐱🐶🐭
🐹🐰🐺🐸🐯🐨🐻🐷🐽🐮🐗🐵
🐒🐴🐎🐫🐑🐘🐼🐍🐦🐤🐥🐣
🐔🐧🐢🐛🐝🐜🪲🐌🐙🐠🐟🐳
🐋🐬🐄🐏🐀🐃🐅🐇🐉🐐🐓🐕
🐖🐁🐂🐲🐡🐊🐪🐆🐈🐩🐾💐
🌸🌷🍀🌹🌻🌺🍁🍃🍂🌿🍄🌵
🌴🌲🌳🌰🌱🌼🌾🐚🌐🌞🌝🌚
🌑🌒🌓🌕🌖🌗🌘🌜🌛🌔🌍🌎
🌏🌋🌌⛅🌔

### 物体

🎍💝🎎🎒🎓🎏🎆🎇🎐🎑🎃👻
🎅🎄🎁🔔🔕🎋🎉🎊🎈🔮💿📀
💾📷📹🎥💻📺📱☎️☎️📞📟📠
💽📼🔉🔈🔇📢📣⌛⏳⏰⌚📻
📡➿🔍🔎🔓🔒🔏🔐🔑💡🔦🔆
🔅🔌🔋📲📧📫📮🛀🛁🚿🚽🔧
🔩🔨💺💰💴💵💷💶💳💸📧📥
📤✉️📨📯📪📬📭🚪🚬💣🔫🔪
💊💉📄📃📑📊📈📉📜📋📆📅
📇📁📂✂️📌📎✒️✏️📏📐📕📗
📘📙📓📔📒📚🔖🔬🔭📛📰🏈
🏀⚽⚾🎾🎱🏉🎳⛳🚵🚴🏇🏂
🏊🏄🎿♠️♥️♣️♦️💎💍🏆🎼🎹
🎻👾🎮🃏🎴🎲🎯🀄🎬📝📝📖
🎨🎤🎧🎺🎷🎸👞👡👠💄👢👕
👕👔👚👗🎽👖👘👙🎀🎩👑👒
👞🌂💼👜👝👛👓🎣☕🍵🍶🍼
🍺🍻🍸🍹🍷🍴🍕🍔🍟🍗🍖🍝
🍛🍤🍱🍣🍥🍙🍘🍚🍜🍲🍢🍡
🥚🍞🍩🍮🍦🍨🍧🎂🍰🍪🍫🍬
🍭🍯🍎🍏🍊🍋🍒🍇🍉🍓🍑🍈
🍌🍐🍍🍠🍆🍅🌽

### 地点

🏠🏡🏫🏢🏣🏥🏦🏪🏩🏨💒⛪
🏬🏤🌇🌆🏯🏰⛺🏭🗼🗾🗻🌄
🌅🌠🗽🌉🎠🌈🎡⛲🎢🚢🚤⛵
⛵🚣⚓🚀✈️🚁🚂🚊🚞🚲🚡🚟
🚠🚜🚙🚘🚗🚗🚕🚖🚛🚌🚍🚨
🚓🚔🚒🚑🚐🚚🚋🚉🚆🚅🚄🚈
🚝🚃🚎🎫⛽🚦🚥⚠️🚧🔰🏧🎰
🚏💈♨️🏁🎌🏮🗿🎪🎭📍🚩🇯🇵
🇰🇷🇨🇳🇺🇸
🇫🇷🇪🇸🇮🇹
🇷🇺🇬🇧🇬🇧
🇩🇪

### 符号

1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣8️⃣9️⃣0️⃣🔟🔢#️⃣🔣◀️
⬇️▶️⬅️🔠🔡🔤↙️↘️➡️⬆️↖️↗️
⏬⏫🔽⤵️⤴️↩️↪️↔️↕️🔼🔃🔄
⏪⏩ℹ️🆗🔀🔁🔂🆕🔝🆙🆒🆓
🆖🎦🈁📶🈹🈴🈺🈯🈷️🈶🈵🈚
🈸🈳🈲🈂️🚻🚹🚺🚼🚭🅿️♿🚇
🛄🉑🚾🚰🚮㊙️㊗️Ⓜ️🛂🛅🛃🉐
🆑🆘🆔🚫🔞📵🚯🚱🚳🚷🚸⛔
✳️✴️💟🆚📳📴💹💱♈♉♊♋
♌♍♎♏♐♑♒♓⛎🔯❎🅰️
🅱️🆎🅾️💠♻️🔚🔛🔜🕐🕜🕙🕥
🕚🕦🕛🕧🕑🕝🕒🕞🕓🕟🕔🕠
🕕🕡🕖🕢🕗🕣🕘🕤💲©️®️™️
❌❗‼️⁉️⭕✖️➕➖➗💮💯✔️
☑️🔘🔗➰〰️〽️🔱⬛⬜✅🔳🔲
⚫⚪🔴🔵🔷🔶🔹🔸🔺🔻


> Blockquotes :star:

### GFM task lists & Emoji & fontAwesome icon emoji & editormd logo emoji :editormd-logo-5x:

- [x] :smiley: @mentions, :smiley: #refs, [links](), **formatting**, and <del>tags</del> supported :editormd-logo:;
- [x] list syntax required (any unordered or ordered list supported) :editormd-logo-3x:;
- [x] [ ] :smiley: this is a complete item :smiley:;
- [ ] []this is an incomplete item [test link](#) :fa-star: @pandao; 
- [ ] [ ]this is an incomplete item :fa-star: :fa-gear:;
    - [ ] :smiley: this is an incomplete item [test link](#) :fa-star: :fa-gear:;
    - [ ] :smiley: this is  :fa-star: :fa-gear: an incomplete item [test link](#);
 
### 反斜杠 Escape
\*literal asterisks\*
            
## 科学公式 TeX(KaTeX)
                    
$$E=mc^2$$

行内的公式$$E=mc^2$$行内的公式，行内的$$E=mc^2$$公式。

$$(\sqrt{3x-1}+(1+x)^2)$$
$$
\displaystyle
\left( \sum\_{k=1}^n a\_k b\_k \right)^2
\leq
\left( \sum\_{k=1}^n a\_k^2 \right)
\left( \sum\_{k=1}^n b\_k^2 \right)
$$
$$\sin(\alpha)^{\theta}=\sum_{i=0}^{n}(x^i + \cos(f))$$

多行公式：

$$
\displaystyle
\left( \sum\_{k=1}^n a\_k b\_k \right)^2
\leq
\left( \sum\_{k=1}^n a\_k^2 \right)
\left( \sum\_{k=1}^n b\_k^2 \right)
$$


$$
\displaystyle 
    \frac{1}{
        \Bigl(\sqrt{\phi \sqrt{5}}-\phi\Bigr) e^{
        \frac25 \pi}} = 1+\frac{e^{-2\pi}} {1+\frac{e^{-4\pi}} {
        1+\frac{e^{-6\pi}}
        {1+\frac{e^{-8\pi}}
         {1+\cdots} }
        } 
    }
$$

$$
f(x) = \int_{-\infty}^\infty
    \hat f(\xi)\,e^{2 \pi i \xi x}
    \,d\xi
$$

### 行内与独行

1.  行内公式：将公式插入到本行内，符号：`$公式内容$`，如：$xyz$
2.  独行公式：将公式插入到新的一行内，并且居中，符号：`$$公式内容$$`，如：$$xyz$$
### 上标、下标与组合

1.  上标符号，符号：`^`，如：$x^4$
2.  下标符号，符号：`_`，如：$x_1$
3.  组合符号，符号：`{}`，如：${16}_{8}O{2+}_{2}$

### 汉字、字体与格式

1.  汉字形式，符号：`\mbox{}`，如：$V_{\mbox{初始}}$
2.  字体控制，符号：`\displaystyle`，如：$\displaystyle \frac{x+y}{y+z}$
3.  下划线符号，符号：`\underline`，如：$\underline{x+y}$
4.  标签，符号`\tag{数字}`，如：$\tag{11}$
5.  上大括号，符号：`\overbrace{算式}`，如：$\overbrace{a+b+c+d}^{2.0}$
6.  下大括号，符号：`\underbrace{算式}`，如：$a+\underbrace{b+c}_{1.0}+d$
7.  上位符号，符号：`\stacrel{上位符号}{基位符号}`，如：$\vec{x}\stackrel{\mathrm{def}}{=}{x_1,\dots,x_n}$

### 占位符

1.  两个quad空格，符号：`\qquad`，如：$x \qquad y$
2.  quad空格，符号：`\quad`，如：$x \quad y$
3.  大空格，符号`\`，如：$x \ y$
4.  中空格，符号`\:`，如：$x : y$
5.  小空格，符号`\,`，如：$x , y$
6.  没有空格，符号``，如：$xy$
7.  紧贴，符号`\!`，如：$x ! y$

### 定界符与组合

1.  括号，符号：`()\big(\big) \Big(\Big) \bigg(\bigg) \Bigg(\Bigg)`，如：$()\big(\big) \Big(\Big) \bigg(\bigg) \Bigg(\Bigg)$
2.  中括号，符号：`[]`，如：$[x+y]$
3.  大括号，符号：`\{ \}`，如：${x+y}$
4.  自适应括号，符号：`\left \right`，如：$\left(x\right)$，$\left(x{yz}\right)$
5.  组合公式，符号：`{上位公式 \choose 下位公式}`，如：${n+1 \choose k}={n \choose k}+{n \choose k-1}$
6.  组合公式，符号：`{上位公式 \atop 下位公式}`，如：$\sum_{k_0,k_1,\ldots>0 \atop k_0+k_1+\cdots=n}A_{k_0}A_{k_1}\cdots$

### 四则运算

1.  加法运算，符号：`+`，如：$x+y=z$
2.  减法运算，符号：`-`，如：$x-y=z$
3.  加减运算，符号：`\pm`，如：$x \pm y=z$
4.  减甲运算，符号：`\mp`，如：$x \mp y=z$
5.  乘法运算，符号：`\times`，如：$x \times y=z$
6.  点乘运算，符号：`\cdot`，如：$x \cdot y=z$
7.  星乘运算，符号：`\ast`，如：$x \ast y=z$
8.  除法运算，符号：`\div`，如：$x \div y=z$
9.  斜法运算，符号：`/`，如：$x/y=z$
10.  分式表示，符号：`\frac{分子}{分母}`，如：$\frac{x+y}{y+z}$
11.  分式表示，符号：`{分子} \voer {分母}`，如：${x+y} \over {y+z}$
12.  绝对值表示，符号：`||`，如：$|x+y|$

### 高级运算

1.  平均数运算，符号：`\overline{算式}`，如：$\overline{xyz}$
2.  开二次方运算，符号：`\sqrt`，如：$\sqrt x$
3.  开方运算，符号：`\sqrt[开方数]{被开方数}`，如：$\sqrt[3]{x+y}$
4.  对数运算，符号：`\log`，如：$\log(x)$
5.  极限运算，符号：`\lim`，如：$\lim^{x \to \infty}_{y \to 0}{\frac{x}{y}}$
6.  极限运算，符号：`\displaystyle \lim`，如：$\displaystyle \lim^{x \to \infty}_{y \to 0}{\frac{x}{y}}$
7.  求和运算，符号：`\sum`，如：$\sum^{x \to \infty}_{y \to 0}{\frac{x}{y}}$
8.  求和运算，符号：`\displaystyle \sum`，如：$\displaystyle \sum^{x \to \infty}_{y \to 0}{\frac{x}{y}}$
9.  积分运算，符号：`\int`，如：$\int^{\infty}_{0}{xdx}$
10.  积分运算，符号：`\displaystyle \int`，如：$\displaystyle \int^{\infty}_{0}{xdx}$
11.  微分运算，符号：`\partial`，如：$\frac{\partial x}{\partial y}$
12.  矩阵表示，符号：`\begin{matrix} \end{matrix}`，如：$\left[ \begin{matrix} 1 &2 &\cdots &4\5 &6 &\cdots &8\\vdots &\vdots &\ddots &\vdots\13 &14 &\cdots &16\end{matrix} \right]$

### 逻辑运算

1.  等于运算，符号：`=`，如：$x+y=z$
2.  大于运算，符号：`>`，如：$x+y>z$
3.  小于运算，符号：`<`，如：$x+y<z$
4.  大于等于运算，符号：`\geq`，如：$x+y \geq z$
5.  小于等于运算，符号：`\leq`，如：$x+y \leq z$
6.  不等于运算，符号：`\neq`，如：$x+y \neq z$
7.  不大于等于运算，符号：`\ngeq`，如：$x+y \ngeq z$
8.  不大于等于运算，符号：`\not\geq`，如：$x+y \not\geq z$
9.  不小于等于运算，符号：`\nleq`，如：$x+y \nleq z$
10.  不小于等于运算，符号：`\not\leq`，如：$x+y \not\leq z$
11.  约等于运算，符号：`\approx`，如：$x+y \approx z$
12.  恒定等于运算，符号：`\equiv`，如：$x+y \equiv z$

### 集合运算

1.  属于运算，符号：`\in`，如：$x \in y$
2.  不属于运算，符号：`\notin`，如：$x \notin y$
3.  不属于运算，符号：`\not\in`，如：$x \not\in y$
4.  子集运算，符号：`\subset`，如：$x \subset y$
5.  子集运算，符号：`\supset`，如：$x \supset y$
6.  真子集运算，符号：`\subseteq`，如：$x \subseteq y$
7.  非真子集运算，符号：`\subsetneq`，如：$x \subsetneq y$
8.  真子集运算，符号：`\supseteq`，如：$x \supseteq y$
9.  非真子集运算，符号：`\supsetneq`，如：$x \supsetneq y$
10.  非子集运算，符号：`\not\subset`，如：$x \not\subset y$
11.  非子集运算，符号：`\not\supset`，如：$x \not\supset y$
12.  并集运算，符号：`\cup`，如：$x \cup y$
13.  交集运算，符号：`\cap`，如：$x \cap y$
14.  差集运算，符号：`\setminus`，如：$x \setminus y$
15.  同或运算，符号：`\bigodot`，如：$x \bigodot y$
16.  同与运算，符号：`\bigotimes`，如：$x \bigotimes y$
17.  实数集合，符号：`\mathbb{R}`，如：`\mathbb{R}`
18.  自然数集合，符号：`\mathbb{Z}`，如：`\mathbb{Z}`
19.  空集，符号：`\emptyset`，如：$\emptyset$

### 数学符号

1.  无穷，符号：`\infty`，如：$\infty$
2.  虚数，符号：`\imath`，如：$\imath$
3.  虚数，符号：`\jmath`，如：$\jmath$
4.  数学符号，符号`\hat{a}`，如：$\hat{a}$
5.  数学符号，符号`\check{a}`，如：$\check{a}$
6.  数学符号，符号`\breve{a}`，如：$\breve{a}$
7.  数学符号，符号`\tilde{a}`，如：$\tilde{a}$
8.  数学符号，符号`\bar{a}`，如：$\bar{a}$
9.  矢量符号，符号`\vec{a}`，如：$\vec{a}$
10.  数学符号，符号`\acute{a}`，如：$\acute{a}$
11.  数学符号，符号`\grave{a}`，如：$\grave{a}$
12.  数学符号，符号`\mathring{a}`，如：$\mathring{a}$
13.  一阶导数符号，符号`\dot{a}`，如：$\dot{a}$
14.  二阶导数符号，符号`\ddot{a}`，如：$\ddot{a}$
15.  上箭头，符号：`\uparrow`，如：$\uparrow$
16.  上箭头，符号：`\Uparrow`，如：$\Uparrow$
17.  下箭头，符号：`\downarrow`，如：$\downarrow$
18.  下箭头，符号：`\Downarrow`，如：$\Downarrow$
19.  左箭头，符号：`\leftarrow`，如：$\leftarrow$
20.  左箭头，符号：`\Leftarrow`，如：$\Leftarrow$
21.  右箭头，符号：`\rightarrow`，如：$\rightarrow$
22.  右箭头，符号：`\Rightarrow`，如：$\Rightarrow$
23.  底端对齐的省略号，符号：`\ldots`，如：$1,2,\ldots,n$
24.  中线对齐的省略号，符号：`\cdots`，如：$x_1^2 + x_2^2 + \cdots + x_n^2$
25.  竖直对齐的省略号，符号：`\vdots`，如：$\vdots$
26.  斜对齐的省略号，符号：`\ddots`，如：$\ddots$

### 希腊字母

字母  实现   字母  实现
A      `A`        α     \alhpa
B      `B`        β     `\beta`
Γ `\Gamma`
γ `\gamma`
Δ `\Delta`
δ `\delta`
E `E` ϵ `\epsilon`

Z  `Z`  ζ  `\zeta`
H `H` η  `\eta`
Θ `\Theta` 
θ `\theta`
I `I`  ι  `\iota`
K `K` κ `\kappa`
Λ  `\Lambda`
λ  `\lambda`
M  `M`
μ`\mu`


### 绘制流程图
Flowchart
```mermaid
flowchart TD
  st([用户登陆]) --> op[登陆操作]
  op --> cond{登陆成功?}
  cond -- Yes --> e([进入后台])
  cond -- No --> op
```

### 绘制序列图

```mermaid
sequenceDiagram
  participant Andrew
  participant China
  Andrew->>China: Says Hello
  Note right of China: China thinks about it
  China-->>Andrew: How are you?
  Andrew->>China: I am good thanks!
```


## 流程图-UML diagrams

```mermaid
graph LR
A[Square Rect] -- Link text --> B((Circle))
A --> C(Round Rect)
B --> D{Rhombus}
C --> D
```


You can render UML diagrams using [Mermaid](https://mermaidjs.github.io/). For example, this will produce a sequence diagram:

```mermaid
sequenceDiagram
Alice ->> Bob: Hello Bob, how are you?
Bob-->>John: How about you John?
Bob--x Alice: I am good thanks!
Bob-x John: I am good thanks!
Note right of John: Bob thinks a long<br/>long time, so long<br/>that the text does<br/>not fit on a row.

Bob-->Alice: Checking with John...
Alice->John: Yes... John, how are you?
```

And this will produce a flow chart:

```mermaid
graph LR
A[Square Rect] -- Link text --> B((Circle))
A --> C(Round Rect)
B --> D{Rhombus}
C --> D
```

## HTML

<p align="center">
<a href="https://mp.weixin.qq.com/s/2-PqF7aYCihbJk-fY8xrOg"><img src="https://img.shields.io/badge/公众号-沉默王二-green.svg?style=for-the-badge" alt="公众号"></a>
  <a href="https://www.zhihu.com/people/cmower"><img src="https://img.shields.io/badge/知乎-沉默王二-informational.svg?style=for-the-badge" alt="知乎"></a>
   <a href="https://blog.csdn.net/qing_gee"><img src="https://img.shields.io/badge/CSDN-沉默王二-important.svg?style=for-the-badge" alt="CSDN"></a>
       <a href="https://space.bilibili.com/513340480"><img src="https://img.shields.io/badge/哔哩哔哩-沉默王二-9cf?style=for-the-badge" alt="哔哩哔哩"></a>
    <a href="https://github.com/itwanger/toBeBetterJavaer"><img src="https://img.shields.io/badge/GitHub-Java程序员进阶之路-critical.svg?style=for-the-badge" alt="Java程序员进阶之路">   
           <a href="https://github.com/itwanger/JavaBooks"><img src="https://img.shields.io/badge/PDF-免费计算机书籍-lightgrey.svg?style=for-the-badge" alt="免费PDF"></a>
</p>


👉 如果国内访问Github网速较慢，我在码云也放了一份书籍资源，国内访问速度更快，<a href="https://gitee.com/itwanger/JavaBooks" target="_blank">点此直达 </a>

本仓库**持续更新**中，后续会陆续分享更多经典电子书，**强烈建议大家 Star 下本仓库**，下次找书可以直接 **Ctrl + F**，找书再也不愁 ！ 


2、Java程序员进阶之路
🔥🔥🔥
我把**自己近 10 年来学习编程的所有原创文章和学习资料**做成了一个网站，适用于**计算机校招应届生以及毕业三年之内的社招求职党**，<a href="https://tobebetterjavaer.com/" target="_blank">传送门</a>

<div align="center">
  <a href="https://tobebetterjavaer.com/home.html">
  <img src="http://cdn.tobebetterjavaer.com/tobebetterjavaer/images/tobebetterjavaer-map.png" target="_blank">
  </a>
</div>


<h1 align="center">awesome-cs-books: 超过 200 本经典的计算机书籍分享</h1>

## 了不起的Markdown
https://zhuanlan.zhihu.com/p/402055590

---

>
> 🧭 **继续探索**：[入门教程](/posts/start-here/) · [免费课程总览](/course/)

