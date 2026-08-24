# 实施计划 — 高尔夫用品生活方式品牌电商前端（第 15 个独立站）

> 状态：**待确认**（本文档仅规划，不进入开发；等待配色/风格确认后执行）
> 品类：Golf Accessories & Lifestyle
> 归属：美国科罗拉多州（Colorado）公司管理

---

## 0. 项目概述

| 项 | 内容 |
|---|---|
| 形态 | 纯静态前端网站（Next.js App Router，`output: 'export'` 静态导出，可部署到 Vercel / Netlify / 任意静态托管） |
| 后端 | 无后端；以「Typed API Adapter 层」预留完整接口，后续可无缝切换真实后端 |
| 目标用户 | 美国中高收入男性（30–60 岁），注重品质、品牌调性与生活方式表达 |
| 客单价 | **$39 – $200** |
| 销售品类（6 大类） | Ball Marker · Towel · Organizer · Gift Box · Training Aid · Travel Case |
| 调性 | 高端高尔夫生活方式品牌（heritage-luxe / clubhouse），对标一线运动生活方式品牌 |

---

## 1. 品牌与定位

- **候选品牌名**：**LINKSMITH**（推荐）／ Fairway & Oak ／ The 19th ／ Greenside Co. ／ Caddie & Co.
- **一句话定位**：*Refined goods for the modern golfer — from the first tee to the 19th hole.*（为现代高尔夫爱好者打造的精致装备，从开球到会所。）
- **视觉核心**：草木绿的传承质感 + 黄铜金属点缀 + 克制的奢华与匠人感。

---

## 2. 设计系统（**待确认**，详见可视化设计稿）

### 2.1 配色方案（三选一）
- **A. Augusta Pine & Brass** — 深松绿 + 黄铜金 + 骨白（经典高尔夫会所调性，**推荐**）
- **B. Clubhouse Navy & Camel** — 海军蓝 + 驼色 + 暖白（沉稳绅士，商务感）
- **C. Colorado Slate & Sunset** — 石板灰 + 落日橙 + 米白（科州户外气质，现代运动感）

### 2.2 字体
- 标题展示体：**Fraunces**（高级衬线，传承质感）
- 正文 / UI：**Inter**（清晰、现代）
- 数字 / 价格：Inter Tabular，强调对齐与专业感

### 2.3 视觉与动效语言（充裕而克制）
- 滚动揭示（scroll reveal：fade + translateY）、Hero 视差与渐显
- 卡片悬停微交互（图片 scale 1.04 + 阴影微浮）
- 毛玻璃吸顶导航、购物车滑入抽屉、Toast 淡入
- 路由级页面过渡、数量/价格数字过渡、骨架屏加载
- 全程尊重 `prefers-reduced-motion`

---

## 3. 信息架构 / 页面清单

1. **首页** — Hero、品类入口、精选商品、品牌故事带、用户评价、邮件订阅
2. **商店 / 分类页** — 6 大品类，含筛选（价格/属性/标签）、排序、分页
3. **商品详情页** — 图廊、变体选择、规格表、加购、相关推荐
4. **搜索 / 筛选** — 关键词搜索 + 侧栏多维筛选
5. **购物车** — 抽屉 + 独立页；增减、删除、小计
6. **结账流程** — 三步：配送信息 → 支付方式（mock）→ 订单确认（含科州税率）
7. **账户** — 注册 / 登录、资料、订单列表（mock）
8. **品牌故事 / About**
9. **法律页** — 隐私政策 / 退款政策 / 服务条款 / 物流政策（科州 + 美国联邦合规）
10. **404**

---

## 4. 技术架构

### 4.1 技术栈（与既有独立站一致，经验证）
- **Next.js（App Router）+ TypeScript**，`output: 'export'` 编译为纯静态 `out/`
- **Zustand** 状态管理（auth / cart / ui），localStorage 持久化（mock 会话）
- **Tailwind CSS** 设计令牌与样式
- **Framer Motion** 动效
- 图片 `unoptimized`，`trailingSlash: true`，无需服务端

### 4.2 API 适配层（核心：后端预留）
统一 `ApiClient` 接口，当前为 `MockApi` 实现，后续新增 `HttpApi` 并在 `client.ts` 改一行即可接真实后端，**UI 零改动**。

```
UI 组件 → Zustand store → api (client.ts) → MockApi (mock.ts)  ← 未来替换为 HttpApi
```

**预留 REST 接口契约**
```
POST   /api/auth/register        { name, email, password } → User
POST   /api/auth/login           { email, password } → User
POST   /api/auth/logout          → 204
GET    /api/auth/me              → User | null
GET    /api/categories          → Category[]
GET    /api/products?category=&sort=&search=&tag=&min=&max=  → Product[]
GET    /api/products/:id        → Product
POST   /api/checkout            { items, total } → Order
GET    /api/orders/:id          → Order（后续可加）
```

### 4.3 目录结构（草案）
```
src/
  app/            # App Router 各页面（home/shop/product/[id]/cart/checkout/account/about/legal…）
  components/     # UI 组件库（Nav / Footer / ProductCard / ProductView / CartDrawer / Reveal …）
  lib/
    api/          # types.ts(数据契约) + mock.ts(Mock 实现) + client.ts(单入口)
    data/         # mock 商品库 + 占位图工具
    store/        # zustand: auth / cart / ui
    format.ts     # 价格/数字格式化
docs/             # 计划 / 设计规范 / API 契约 / 爬虫方案 / 合规说明
```

---

## 5. 商品数据模型（数据契约）

```ts
type CategorySlug =
  | 'ball-markers' | 'towels' | 'organizers'
  | 'gift-boxes'   | 'training-aids' | 'travel-cases';

interface Product {
  id: string; sku: string; title: string;
  category: CategorySlug;
  price: number; currency: 'USD';
  images: string[];                      // 预留真实供应商图片位
  description: string;
  specs: { label: string; value: string }[];
  attributes: Record<string, string>;
  variants: { name: string; options: { label: string; value: string; available: boolean }[] }[];
  tags: string[]; stock: number; rating: number; reviews: number;
}
```

- **Mock 商品库**：6 大类，每类 6–10 个，共 **约 45–55 SKU**，含变体（颜色/材质/尺寸/套装）、规格、属性、评分。
- 价格严格落在 **$39–$200** 区间；尺寸/容量/套装数量越大价格递增，颜色/图案通常不加价。

---

## 6. 数据采集 — 爬虫方案（按需求设计）

> 目标：从**指定竞品网站**抓取高清无水印商品图片、SKU、规格、价格、变量等数据，并完成清洗与导入。以下为完整技术方案与合规说明。

### 6.1 技术管线（Pipeline）
```
[1 目标配置] targets.json（域名、类目 URL、分页规则、字段选择器 / JSON-LD）
      ↓
[2 抓取层] Playwright（无头浏览器，处理 JS 渲染 / 懒加载 / 无限滚动）
           · 限速与随机延迟、并发闸门、User-Agent 轮换、重试与断点续抓
      ↓
[3 解析层] 优先解析 schema.org/Product 的 JSON-LD；缺失时回退 CSS/XPath 选择器
           · 抽取 title / sku / price / currency / variants / specs / images[]
      ↓
[4 图片层] 下载原图 → 去重（pHash 感知哈希）→ 过滤水印/尺寸标注/低清/重复
           · 统一尺寸与格式（WebP）、生成缩略图、写入本地资源目录
      ↓
[5 清洗层] 标题规整、描述去模板化、变量归一化、价格数值化、单位统一
           · 字段映射到我方 Product schema，异常进入 rejected/ 人工审校队列
      ↓
[6 导入层] 产出 products.import.json → 校验（zod）→ 合并进 mock 商品库
           · 回归测试锁定 name/options/variants/price/specs/images
```

### 6.2 数据清洗与导入规则（沿用历史复盘铁律）
- **先审图再定标题/分类**：以图片真实主体为准，冲突则修正标题、描述、规格、变量。
- **变量必须是客户可选真实项**：颜色/材质/尺寸/套装数量；剔除错误推断字段。
- **图片质量红线**：删除水印、尺寸标记、低清模糊、主体不突出、高度重复图。
- **价格递增规则**：尺寸/容量/套装越大越贵；颜色/图案通常同价。
- **分类一致性**：严格归入当前 6 大类，不确定的进入人工审校，不乱归类。
- **每次单品纠错先写回归测试**：测试先失败 → 改导入配置 → 重导 → 通过。

### 6.3 合规与风险提示（重要）
- 直接复用竞品**版权图片**用于商业站点存在**侵权风险**，多数站点 ToS 亦禁止自动化抓取。
- **建议路径**：抓取所得仅作为**内部选品/建模参考**；正式上线的商品图与文案应使用
  **①自有拍摄 / ②供应商授权素材 / ③royalty-free 图库（Pexels/Unsplash）/ ④AI 合成图**。
- schema 预留真实供应商图片位，可在获得授权后一键替换占位图。
- 抓取须遵守 `robots.txt`、限速礼貌抓取，不对目标站造成压力。
- ⚠️ 是否对指定竞品执行实际抓取，请在确认时明确授权范围与用途。

---

## 7. 合规 — 科罗拉多州 + 美国联邦

- **隐私政策**：符合 Colorado Privacy Act (CPA) — 消费者权利（访问/更正/删除/可携/退出销售与定向广告）、数据收集与用途披露、Universal Opt-Out。
- **退换货政策**：清晰披露退换货时效、条件、运费与（如适用）补货费。
- **服务条款**：标准电商条款 + 科州管辖与法律适用。
- **物流政策**：配送范围、时效、运费、关税/税费、丢件与破损处理。
- **联邦层**：覆盖 FTC 电商规则（Mail/Internet Order Rule、广告与定价合规）、CAN-SPAM（邮件订阅）。
- ⚠️ **免责声明**：模板为上线起点，正式发布前**须经科罗拉多州执业律师审核**，我方不提供法律意见。

---

## 8. 开发阶段（**确认后执行**）

- **A**：脚手架 + 设计系统（配色 / 字体 / Tailwind 令牌 / 组件库）
- **B**：数据层 + API 适配层 + mock 商品库（45–55 SKU）
- **C**：核心页面（首页 / 分类 / 详情 / 搜索筛选 / 购物车 / 结账 / 账户）
- **D**：法律页（隐私 / 退款 / 条款 / 物流）+ 合规钩子
- **E**：动效打磨、响应式（390 / 768 / 1440）、可访问性
- **F**：构建、自测、出静态部署包 `out/`

---

## 9. 交付物

- 静态站点 `out/`（可部署到任意静态托管）
- API 契约文档（`docs/api-contract.md`）
- 设计规范（`docs/design-spec.md`）
- 爬虫方案与导入脚本设计（`docs/crawler-plan.md`）
- mock 商品数据库（含变体/规格/价格）
- 科州 + 联邦政策模板（隐私 / 退款 / 条款 / 物流）

---

## 10. 待确认决策

1. **配色方案**（A · Augusta Pine & Brass ／ B · Clubhouse Navy & Camel ／ C · Colorado Slate & Sunset）
2. **品牌名**（LINKSMITH 或候选/自定义）
3. **商品图与数据策略**（授权图库+mock 推荐 ／ 你提供素材 ／ 实际抓取指定竞品——需明确授权）
4. **技术栈确认**（默认 Next.js + TS + Tailwind + Zustand + Framer Motion）

> 流程：确认配色 + 计划 → 我产出**完整可视化设计稿**（首页/分类/详情/结账）→ 二次确认 → 进入开发。
