---
title: .fdx 其实是一份 XML：转换、转义与校验实操
published: 2026-12-14
description: 面向新手的 3 篇实操系列第 2 篇：拆解 .fdx 的 XML 结构，演示 Fountain 到 .fdx 的转换、转义与良构校验流程。
image: /assets/images/avatar.avif
tags:
  - 新手必看
  - AIGC
  - AI视频
  - 剧本
  - FDX
  - XML
  - AI短剧
category: AI短剧
lang: zh-CN
draft: false
pinned: false
comment: true
series: 小说转专业剧本
seriesOrder: 2
---
# .fdx 其实是一份 XML：转换、转义与校验实操

> 面向新手的 3 篇实操系列 · 第 2 篇  
> 研究基准日：2026 年 12 月 14 日

## 核心结论

`.fdx` 常见形态是 UTF-8 XML。把 Fountain 转成 `.fdx`，本质上就是：**先解析纯文本段落，再给每段标上元素类型，最后输出 XML。**

但“XML 没报错”只说明文件良构，不保证 Final Draft 一定能正常打开。真正可靠的流程是：

```text
转义与生成 XML
  → XML 良构校验
  → FDX 结构抽查
  → 目标软件打开并回存
```

## 一、一份最小 .fdx 长什么样？

```xml
<?xml version="1.0" encoding="UTF-8"?>
<FinalDraft DocumentType="Script" Template="No" Version="1">
  <Content>
    <Paragraph Type="Scene Heading">
      <Text>INT. COFFEE &amp; BOOKS - NIGHT</Text>
    </Paragraph>
    <Paragraph Type="Action">
      <Text>Rain taps the window.</Text>
    </Paragraph>
    <Paragraph Type="Character">
      <Text>ELENA</Text>
    </Paragraph>
    <Paragraph Type="Dialogue">
      <Text>Are you leaving?</Text>
    </Paragraph>
  </Content>
</FinalDraft>
```

你需要认出的只有五个层级：

1. XML 声明；
2. 根节点 `<FinalDraft>`；
3. 正文容器 `<Content>`；
4. 段落 `<Paragraph Type="...">`；
5. 文本 `<Text>`。

Final Draft 未公开一套可供第三方完整实现、长期稳定的官方 XSD；上面是广泛兼容的最小结构思路。复杂模板、页面布局、标题页、版本特有属性不在这个极简示例里。

## 二、六个核心段落类型，而不是“五个标签”

本系列第一篇列出的六类核心元素是：

- `Scene Heading`
- `Action`
- `Character`
- `Dialogue`
- `Parenthetical`
- `Transition`

转换时建议用白名单约束。无法判断的行宁可归为 `Action`，也不要随意发明类型。

| 检查项 | 合格示例 | 常见错误 |
|---|---|---|
| 根节点 | `<FinalDraft ...>` | `<screenplay>` |
| 正文容器 | `<Content>` | 文本直接放在根节点下 |
| 段落类型 | `Type="Dialogue"` | `type="dialogue"` 或中文类型名 |
| 文本位置 | `<Text>台词</Text>` | 把台词只放在属性里 |
| 编码 | UTF-8，无 BOM | 声明 UTF-8，实际却是其他编码 |

## 三、XML 转义：不止 `&`、`<`、`>`

### 最常用规则

| 字符/情况 | 在文本中怎么处理 |
|---|---|
| `&` | 必须写成 `&amp;` |
| `<` | 必须写成 `&lt;` |
| `>` | 通常可保留；为安全可写 `&gt;`，尤其避免 `]]>` |
| 双引号 `"` | 文本中通常可保留；属性值中写 `&quot;` |
| 单引号 `'` | 文本中通常可保留；单引号属性值中写 `&apos;` |
| 控制字符 | 从 Word 粘贴的非法控制字符应删除或规范化 |

例如场头：

```text
INT. COFFEE & BOOKS - NIGHT
```

在 XML 文本中必须写：

```xml
<Text>INT. COFFEE &amp; BOOKS - NIGHT</Text>
```

软件打开并解析后，显示的仍是 `&`，不是 `&amp;`。

### 一个安全的通用转义函数

生成 XML 时，文本和属性都先过一遍：

```js
function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
}
```

注意顺序：先替换 `&`，否则会把后来生成的 `&amp;` 再破坏一次。

## 四、浏览器本地校验器：复制即可用

把下面内容保存为 `fdx-check.html`，双击打开。它不会上传文件；文件读取、XML 解析和下载都在浏览器内存中完成。

```html
<!doctype html>
<meta charset="utf-8">
<title>FDX XML 本地校验</title>
<input type="file" id="file" accept=".fdx,.xml">
<pre id="result">选择一个 .fdx 或 .xml 文件</pre>

<script>
const expectedTypes = new Set([
  'Scene Heading', 'Action', 'Character',
  'Dialogue', 'Parenthetical', 'Transition'
]);

document.getElementById('file').addEventListener('change', async event => {
  const text = await event.target.files[0].text();
  const doc = new DOMParser().parseFromString(text, 'text/xml');
  const parseError = doc.querySelector('parsererror');
  const out = document.getElementById('result');

  if (parseError) {
    out.textContent = 'XML 解析失败：\n' + parseError.textContent;
    return;
  }

  const root = doc.documentElement;
  const paragraphs = [...doc.querySelectorAll('Paragraph')];
  const types = paragraphs.map(p => p.getAttribute('Type'));
  const unknownTypes = [...new Set(types)].filter(t => !expectedTypes.has(t));

  const report = {
    rootNode: root.nodeName,
    hasContent: !!doc.querySelector('Content'),
    paragraphCount: paragraphs.length,
    foundTypes: [...new Set(types)],
    unknownTypes,
    warning: root.nodeName !== 'FinalDraft'
      ? '根节点不是 FinalDraft，目标软件可能无法打开。'
      : 'XML 良构；仍需目标软件回读测试。'
  };

  out.textContent = JSON.stringify(report, null, 2);
});
</script>
```

### 它能验什么，不能验什么？

| 层级 | 这个检查器能做什么 | 仍需人工做什么 |
|---|---|---|
| XML 良构 | 能发现标签、实体、编码层解析错误 | 无 |
| FDX 结构 | 能查根节点、Content、Type 白名单 | 版本相关字段无法完整保证 |
| 语义顺序 | 可简单检查角色后是否接对白 | 需人工看戏剧逻辑 |
| 分页 | 不能准确计算 Final Draft 分页 | 在目标软件导出 PDF 复核 |

## 五、如何证明“本地转换、零上传”？

“零上传”不是一句口号。更准确的承诺是：**页面代码不发起网络请求，文件内容不离开浏览器内存。** 你可以自己验证：

1. 断网后打开 HTML；
2. 转换、校验、下载都仍可完成；
3. 打开浏览器开发者工具的 Network 面板；
4. 整个流程没有请求；
5. 查看源码，没有 CDN 字体、统计脚本、`fetch`、`XMLHttpRequest`、`sendBeacon`；
6. 下载使用 `Blob` 和 `URL.createObjectURL()`，不是把文件发到服务器。

本地工具也意味着没有云端备份：先保存 `.fountain` 源稿，再导出 `.fdx`。

## 六、常见故障与处理

| 现象 | 最可能原因 | 处理 |
|---|---|---|
| 浏览器报 parsererror | `&` 未转义或标签未闭合 | 从报错位置附近检查实体与标签 |
| XML 合法但软件拒绝打开 | 根节点/结构不是软件接受的 FDX 形态 | 对照目标软件导出的样本修结构 |
| 打开后所有内容都像动作 | 段落类型缺失或拼写错误 | 检查 `Type` 白名单与大小写 |
| 中文乱码 | 文件编码与 XML 声明不一致 | 统一 UTF-8，无 BOM |
| 页数和原稿不同 | 分页引擎、字体度量、页面设置不同 | 在目标软件中导出最终 PDF |

## 交出前的 XML 核查清单

- [ ] 第一行是 XML 声明，编码为 UTF-8。
- [ ] 文件能被 `DOMParser` 解析，无 `parsererror`。
- [ ] 根节点为 `FinalDraft`。
- [ ] 有 `<Content>` 容器。
- [ ] 每个段落使用约定好的 `Type`。
- [ ] `&`、`<`、`>`、引号和控制字符已按位置转义。
- [ ] 示例中的 `COFFEE & BOOKS` 在源码中是 `COFFEE &amp; BOOKS`。
- [ ] 已在目标软件实际打开一次。
- [ ] `.fountain`、`.fdx`、PDF 的版本日期一致。

## 主要参考

- W3C XML 1.0 预定义实体与合法字符：https://www.w3.org/TR/REC-xml/
- MDN DOMParser：https://developer.mozilla.org/en-US/docs/Web/API/DOMParser
- MDN File API：https://developer.mozilla.org/en-US/docs/Web/API/File_API
- MDN Blob：https://developer.mozilla.org/en-US/docs/Web/API/Blob
