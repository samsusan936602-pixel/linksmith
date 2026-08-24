# LINKSMITH（web15）工作交接文档

> 高尔夫配件 & 生活方式品牌独立站 · 纯静态前端 + 预留后端接口
> 交接日期：2026-07-17 · 状态：**前端全部完成并通过构建验证，可交接续做**

---

## 1. 一句话现状

LINKSMITH 是第 15 个独立站，品牌方案已确认（**B · Clubhouse Navy & Camel**），
全部 12 类页面 + 60 个商品详情页已开发完成，`next build` 成功产出纯静态包到
`out/`，本地服务验证 12 个页面全 200、404 正常。爬虫流水线脚本已就绪但**尚未跑真实数据**。

---

## 2. 项目基本信息

| 项 | 值 |
|----|----|
| 项目根目录 | `D:\codex-project\web15` |
| 品牌名 | **LINKSMITH** |
| 品类定位 | 高尔夫配件 & 生活方式 |
| 目标用户 | 美国 30–60 岁中高收入男性 |
| 价格带 | **$39 – $200** |
| 主体 | 美国科罗拉多州公司（法律页按 CO + 联邦合规） |
| 6 大品类 | ball-markers / towels / organizers / gift-boxes / training-aids / travel-cases |

**设计方案（已确认，不要改）**
- 主色 navy `#1B2A41`，次色 steel `#33507A`，强调色 camel `#C99E6A` / camelDk `#B0824C`
- 背景 sand `#F6F2EA` / cream `#FBF8F1`，正文 ink `#1C2431`，次要 muted `#7A8290`，描边 line `#E4DDCF`
- 字体：Fraunces（衬线，标题）+ Inter（无衬线，正文）
- 规则：所有 CTA = camel 底 + navy 字；所有价格用 camel 色；深色区块用 navy；暖色区块用 sand

---

## 3. 技术栈

- **Next.js 14 App Router**，`output: 'export'` 纯静态导出
- **TypeScript** + **Tailwind CSS**（自定义 design token）
- **Zustand**（auth/cart/ui store，localStorage 持久化）
- **Framer Motion**（动效，缓动 `[0.22, 1, 0.36, 1]`）
- **Playwright**（爬虫，devDependency）
- 图片：SVG data-URI 占位（离线安全），真实图由爬虫导入到 `public/products/`

---

## 4. 目录结构（关键部分）

```
web15/
├─ src/
│  ├─ app/                        # 页面（App Router）
│  │  ├─ page.tsx                 # 首页
│  │  ├─ shop/page.tsx            # 商店（筛选/排序/搜索，含 Suspense）
│  │  ├─ product/[id]/page.tsx    # 商品详情（generateStaticParams）
│  │  ├─ cart/ checkout/ account/ # 购物车 / 3步结账 / 登录注册
│  │  ├─ about/                   # 品牌故事
│  │  ├─ privacy/ refund/ terms/ shipping/  # 4 个法律页（CO+联邦合规）
│  │  ├─ not-found.tsx            # 404
│  │  ├─ layout.tsx globals.css   # 布局 + 全局样式
│  ├─ components/                 # Nav/Footer/ProductCard/ProductView/CartDrawer/Reveal/LegalPage
│  └─ lib/
│     ├─ api/types.ts             # ★ 唯一数据契约（ApiClient 接口）
│     ├─ api/mock.ts              # MockApi（localStorage 实现）
│     ├─ api/client.ts            # ★ export const api = new MockApi()  ← 上线换 HttpApi 只改这里
│     ├─ data/products.ts         # ★ 30 模型 × 2 色 = 60 SKU 目录
│     ├─ data/placeholder.ts      # SVG 占位图生成
│     ├─ format.ts                # formatUSD / coTax(2.9%) / shipping(>$75免运费)
│     └─ store/                   # auth.ts / cart.ts / ui.ts（Zustand）
├─ scripts/crawler/               # 爬虫三阶段流水线
│  ├─ targets.json                # ★ 爬取配置（需填真实竞品 URL）
│  ├─ scrape.mjs                  # 阶段1：抓取 → raw/
│  ├─ clean.mjs                   # 阶段2：清洗（去重/去水印/价格clamp/品牌洗）→ output/
│  └─ import.mjs                  # 阶段3：导入 → src/lib/data/crawled.ts + public/products/
├─ docs/
│  ├─ implementation-plan.md      # 总实施计划
│  ├─ design-spec.md              # 设计规范
│  ├─ api-contract.md             # ★ 后端接口契约（REST 映射）
│  └─ crawler-plan.md             # ★ 爬虫使用手册
├─ out/                           # ★ 构建产物（纯静态，可直接部署）
├─ package.json  next.config.mjs  tailwind.config.ts  tsconfig.json
└─ HANDOVER.md（本文件）
```

---

## 5. 已完成 ✅

- [x] 项目脚手架、配置、design token
- [x] 数据层 + API 适配层（单一 `ApiClient` 接口，MockApi 实现）
- [x] 全部页面（12 类）+ 全套组件
- [x] 商品目录：60 SKU，全部 $39–$200，6 品类均衡分布
- [x] 功能闭环（Mock + localStorage）：登录/注册、购物车、3 步结账、分类筛选/搜索/排序、商品详情、加购动效
- [x] 4 个法律页（隐私/退换货/条款/物流）按科罗拉多 CPA + 美国联邦（FTC/CAN-SPAM）起草
- [x] 爬虫三阶段脚本 + 配置 + 使用文档
- [x] `npm install` + `next build` 成功，75 静态页生成
- [x] 本地服务验证：12 页全 200，404 正常，HTML 含真实内容

---

## 6. 待办 / 后续工作 🔜

按优先级排列：

### P0 — 真实商品数据（核心）
1. 在 `scripts/crawler/targets.json` 填入**真实竞品的 collection URL**（替换 `EXAMPLE-COMPETITOR` 占位），并按目标站 DOM 调整 `productLinkSelector`
2. `npx playwright install chromium`（首次）
3. 依次跑：`npm run crawl` → `npm run crawl:clean` → `npm run crawl:import`
4. 检查生成的 `src/lib/data/crawled.ts` 与 `public/products/` 图片质量（去水印/去重是否干净）
5. 在 `src/lib/data/products.ts` 里 `spread crawledProducts` 到 `allProducts`（一行，见 crawler-plan.md 第 5 节）
6. 重新 `npm run build`

> ⚠️ 合规提醒：只抓授权站点，遵守 robots.txt/ToS；爬取的商品图仅作 staging/参考，商用发布前需替换为自有版权图。`sourceUrl` 字段已保留溯源。

### P1 — 视觉与内容打磨
- 用真实/自有产品图替换 SVG 占位图
- 补充每个品类的真实规格、文案、评价数
- 首页 hero、story band 换真实场景大图

### P2 — 接入真实后端（上线时）
- 按 `docs/api-contract.md` 实现 `HttpApi`（8 个端点：categories/products/product/register/login/me/logout/orders）
- 在 `src/lib/api/client.ts` 把 `new MockApi()` 换成 `new HttpApi(base)`——**UI 零改动**
- 接入真实支付（Stripe/Shopify），替换 checkout 的 mock 支付
- session 从 localStorage 换成 httpOnly cookie / JWT

### P3 — 部署
- `out/` 是纯静态，可直接丢到 Vercel / Netlify / Cloudflare Pages / EdgeOne / 任意 CDN
- 或用本项目内置的 CloudStudio 部署能力

---

## 7. 常用命令

```bash
cd D:\codex-project\web15

npm run dev            # 开发模式（热更新，http://localhost:3000）
npm run build          # 生产构建 → out/
npm run lint           # 代码检查

# 本地预览已构建的静态包：
cd out && python -m http.server 4173   # http://localhost:4173

# 爬虫流水线：
npx playwright install chromium        # 首次
npm run crawl                          # 阶段1 抓取
npm run crawl -- --only towels         # 只抓某品类
npm run crawl:clean                    # 阶段2 清洗
npm run crawl:import                   # 阶段3 导入
```

---

## 8. 关键约定 / 注意事项（续做必读）

1. **数据契约唯一**：全站只通过 `src/lib/api/types.ts` 的 `ApiClient` 接口取数，换后端只改 `client.ts` 一行。新增字段先改 `types.ts`。
2. **localStorage keys**：`linksmith-users` / `linksmith-session` / `linksmith-auth` / `linksmith-cart`（换品牌记得同步改）。
3. **价格红涨绿跌不适用**（这是电商站，非股票）；货币统一 `formatUSD`，税率 CO 2.9%，>$75 免运费。
4. **图片路径**：占位图走 `placeholder.ts`；真实图走 `public/products/*`，`Product.images` 已指向该路径。
5. **法律页**：模板已标注"需 CO 执业律师复核后发布"，正式上线前务必律师过一遍。
6. **构建字体警告可忽略**：构建时无法下载 Google Fonts 内联优化，但运行时浏览器通过 `<link>` 正常加载，功能无影响。
7. **静态导出限制**：无 SSR/API Routes；所有交互靠客户端 + Mock。动态商品页靠 `generateStaticParams` 预生成。
8. **蓝本来源**：本项目复用同目录 `web14`（Driftline 钓鱼站）成熟结构改造，遇到模式问题可参考它。

---

## 9. 给新对话（Codex）的启动提示词

> 复制下面整段，粘贴到 Codex 新对话即可无缝接手。

```
我在继续开发一个已完成前端的独立站项目，请先阅读项目根目录的交接文档再动手。

项目路径：D:\codex-project\web15
项目：LINKSMITH —— 高尔夫配件 & 生活方式品牌独立站（美国科罗拉多州公司，目标美国 30-60 岁中高收入男性，价格带 $39-200）
技术栈：Next.js 14 App Router (output:'export' 纯静态) + TypeScript + Tailwind + Zustand + Framer Motion
设计方案（已确认，勿改）：主色 navy #1B2A41，强调色 camel #C99E6A，字体 Fraunces + Inter

现状：全部 12 类页面 + 60 个商品 SKU 已开发完成，next build 成功产出静态包到 out/，本地验证全部 200。
架构关键：全站只通过 src/lib/api/types.ts 的 ApiClient 接口取数，当前用 MockApi(localStorage)，换后端只改 src/lib/api/client.ts 一行。

请先读这两个文件了解全貌，再等我的具体指令：
1. D:\codex-project\web15\HANDOVER.md（工作交接文档，含目录结构、待办、约定）
2. D:\codex-project\web15\docs\crawler-plan.md（爬虫使用手册）

我接下来要做的是【在此填写你的具体任务，例如："跑爬虫导入真实商品数据" / "接入真实后端 API" / "部署到 Vercel" / "换真实产品图" 等】。
读完文档后先给我一句话确认你理解了现状，再开始。
```

---

_交接完毕。有任何架构疑问，优先看 `docs/` 下四份文档 + 本文件第 8 节约定。_
