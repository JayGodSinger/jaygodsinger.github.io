# AI 美术风格设计入门：从"地域画风"到"写实—NPR 光谱"，再到可复用的出图提示词

> 本文整理自一次完整的实战讨论：我们要为影视短剧 / 漫剧建立一套"按美术风格"分类的资产库，并最终用 AI 文生图逐档验证。文章记录了分类思路的演进、最终的光谱框架，以及可直接拿去出图的提示词模板。

---

## 一、为什么不能用"地域"给画风分类

最开始的直觉是按 **国漫、日漫、欧漫** 来分。但很快发现这个维度站不住脚：

- **地域描述的是"谁在做 / 谁在看"，不是"画面长什么样"。**
- 阿拉伯、非洲、拉美都有自己的视觉传统，用几个地域标签既挂一漏万，又混进了文化偏好而非画风本质。
- "甜宠风""霸总风"也不是画风，而是**题材 + 爽点标签**——同一题材可以套任何画风。

**结论**：美术风格分类的唯一标准，应该是**视觉本身**，而不是产地或题材。

---

## 二、正确的主轴：写实 ←→ 抽象 光谱

把风格按"视觉抽象程度"排成一条连续光谱，从"最像真实世界"到"最脱离现实"：

```
照片级写实 → PBR写实 → 半写实 → NPR-PBR → 二次元/萌系/卡通夸张 → 水墨/油画/线稿
```

- 越靠左越**还原物理真实**（对应 PBR 技术路线）
- 越靠右越**主观艺术化**（对应 NPR 技术路线）

这样分类，不管哪个地域、哪种文化的作品，都能对号入座。

---

## 三、两大技术哲学：PBR 与 NPR

### PBR（Physically Based Rendering，基于物理的渲染）
追求真实：光影遵循能量守恒，材质有真实反射、次表面散射。目标是"像真的"。

### NPR（Non-Photorealistic Rendering，非真实感渲染）
不追求真实，而是把光影"画"出来或风格化。目标是"像画出来的"。赛璐璐、水墨、油画、素描都属于 NPR。

### 关键厘清：NPR 与 PBR 不是绝对对立
存在一个交叉带——**NPR-PBR / 风格化 PBR**：用物理材质的真实底子，叠加卡通或手绘光照，做出"立体但不写实"的效果（《原神》《崩坏：星穹铁道》就是这条路线）。

---

## 四、最终资产库：10 个子类

我们把光谱落成 10 个可验证的子类，便于建文件夹和出图测试。

### NPR 端（七档）

- **NPR-PBR（风格化 PBR / 游戏 CG 感）**：物理材质底 + 美化光影，角色偏漫画/游戏比例
- **NPR-Q版萌系**：2~4 头身，大眼圆脸，粉彩平涂，贴纸感
- **NPR-二次元（赛璐璐）**：平涂色块 + 清晰描边，硬边阴影，经典番剧帧
- **NPR-卡通夸张（沙雕漫）**：比例变形、粗勾线、表情包化、无厘头
- **NPR-水墨写意**：黑白墨色、留白晕染、写意意境
- **NPR-素描线稿**：铅笔线条、排线明暗、无上色
- **NPR-油画厚涂**：厚重笔触、叠色、画布肌理、体积感强

### 写实端（三档）

- **写实-照片级**：真实毛孔微表情、自然光、浅景深、胶片颗粒，几乎等同实拍
- **写实-PBR（物理写实 / 仿真人）**：材质反射准确、打光干净、五官适度美化，AI 真人短剧脸
- **写实-半写实**：真实比例体积，但皮肤光滑无毛孔、柔光厚涂，国风过渡带

---

## 五、一个容易混的边界：NPR-PBR vs 写实-PBR

实战中发现这两档"美术感觉差不多"，原因是——**它们共用同一套 PBR 材质底层，差异只在角色比例与面部处理**：

| 维度 | NPR-PBR | 写实-PBR |
|---|---|---|
| 材质逻辑 | 物理反射 | 物理反射（同源） |
| 角色比例 | 漫画/游戏化（头略大、眼略大） | 真人比例、真人骨相 |
| 目标感 | 游戏 CG / 漫改角色 | AI 仿真人短剧脸 |

**记忆法**：同底不同比例。前者偏二次元/游戏，后者偏真人短剧。

---

## 六、混合是常态，不是例外

实际成片极少是纯单一风格，多为"**主风格 + 辅助层**"：

- 某仙侠漫剧 = 国风厚涂 + 水墨背景
- 某志怪短剧 = 仿真人写实底 + 中式恐怖氛围
- 某 AI 短剧 = 写实-PBR 质感 + 玄幻特效

所以文件夹分类是**资产库与选型框架**，验证时不必强求纯色归类。

---

## 七、AI 出图提示词模板（同一场景横向对比）

为验证各档差异，统一用"**古风少女持剑立于月下庭院**"场景，只换风格关键词。

### NPR-PBR
```
stylized PBR game character render, game-ready skin with soft subsurface glow but no visible pores, physically based metal and silk reflections, clean rim light, stylized proportions with slightly larger eyes, ancient courtyard at night, girl holding a sword, UE5 stylized look
negative: photorealistic skin pores, flat anime cel shading, oil paint strokes, pencil lines, ink wash
```

### NPR-Q版萌系
```
chibi kawaii illustration, 3-head-tall body, oversized round head, huge glossy eyes, pastel palette, thick even outline, single flat shadow layer, sticker-like, tiny sword, simplified courtyard
negative: realistic proportions, detailed shading, adult features
```

### NPR-二次元赛璐璐
```
anime cel shading, flat ungradiented color blocks, hard-edged shadows, crisp black lineart, two-tone hair with sharp highlight, saturated anime palette, girl in white kimono holding a katana, night courtyard, sparkle particles
negative: painterly blending, realistic skin, 3D render, ink wash
```

### NPR-卡通夸张
```
exaggerated cartoon meme style, distorted goofy proportions, uneven thick black outline, shouting mouth, flat bright primary colors, sword replaced by a giant spatula, silly crooked courtyard, comedic energy
negative: elegant composition, subtle shading, realistic anatomy
```

### NPR-水墨写意
```
Chinese ink wash xieyi painting, monochrome black ink on rice paper, large empty white space, wet bleeding edges, dry brush texture, moon as a plain ink circle, figure in flowing robe, minimal pale ink tint, poetic atmosphere
negative: saturated color, 3D shading, anime eyes, thick outline
```

### NPR-素描线稿
```
graphite pencil sketch, black and white only, visible paper tooth, hatching and cross-hatching for shadow, loose quick strokes, no fill color, girl with sword in courtyard, storyboard concept sketch
negative: color, digital painting, smooth gradient, cel shading
```

### NPR-油画厚涂
```
oil painting impasto, thick visible brush ridges, palette knife paint, layered warm ochre and deep blue, textured canvas weave, classical chiaroscuro lighting, figure built from brushstrokes
negative: flat color blocks, clean lineart, digital smoothness, anime style
```

### 写实-照片级
```
photorealistic film photograph, real human skin with visible pores and fine wrinkles, uneven natural complexion, moonlight from upper left, shallow depth of field, 85mm lens, slight film grain, weathered stone, candid expression
negative: illustration, painting, 3D render, plastic skin, beautified features
```

### 写实-PBR（仿真人）
```
physically based realistic render, accurate PBR materials, metal guard with sharp specular highlight, silk anisotropic sheen, skin with subsurface scattering but cleaned and evenly lit, three-point cinematic lighting, slightly idealized face, AI live-action short drama look
negative: visible pores, flat cartoon shading, painterly brushwork, low detail
```

### 写实-半写实
```
semi-realistic guofeng thick painting, correct human proportions and volume, smooth skin with no pores, refined elegant features, soft painterly light, brush strokes visible in fabric and hair, muted blue and silver palette
negative: photographic pores, flat anime shading, chibi proportions, heavy impasto
```

### 共用负向词
```
blurry, deformed hands, extra limbs, bad anatomy, watermark, text, oversaturated, plastic skin
```

### 参数建议
- Midjourney：`--ar 9:16 --style raw --v 6`
- Stable Diffusion：DPM++ 2M Karras，CFG 7~9，步数 28~35

---

## 八、给初学者的三条实操建议

1. **固定场景，只换风格词**：这是横向验证画风差异最有效的方法，避免构图变量干扰判断。
2. **先主后辅写混合风格**：如 `semi-realistic guofeng thick painting + ink wash background`。
3. **提示词要带排除词**：尤其写实端加 `anime, illustration`，NPR 端加 `real photo, skin pores`，否则容易串味。

---

## 结语

AI 美术风格设计的核心，不是背一堆风格名词，而是**建立一条清晰的视觉光谱**，理解每个风格在光谱上的位置和相邻关系。有了这个框架，无论面对哪种文化、哪种媒介的作品，都能快速定位、准确描述、并转化为可复用的出图提示词。

> 本文由一次从"地域分类"到"光谱框架"再到"提示词验证"的完整实战讨论整理而成。
