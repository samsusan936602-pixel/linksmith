# LINKSMITH / web15 - OpenCode 交接文档

> 用途：在 OpenCode / Codex 的全新对话中快速接手本项目
> 项目路径：`D:\codex-project\web15`
> 最后核对：2026-07-22（Asia/Shanghai）
> 当前阶段：90 个真实商品 + 真实图片 + 完整政策合规 + 全站真实场景图

## 0. 接手前先看这里

1. **先执行 `git status --short`，再做任何修改。** 当前仓库没有基线提交，项目文件全部未跟踪；不要使用 `git clean`、`git reset --hard` 或其他可能清除文件的命令。
2. 设计方案已确认：Navy `#1B2A41` + Camel `#C99E6A` + Fraunces + Inter，不要重做品牌。
3. 商品图片是真实图片（从 Shopify 店铺抓取下载到 `public/products/`），不是 SVG 占位图。
4. 场景图片是真实高尔夫照片（从 Unsplash 下载到 `public/scenes/`）。
5. 数据与账号、购物车、结账均为前端 Mock；未接入真实后端或支付。
6. 爬虫配置已从 Amazon/AliExpress 切换到 Shopify `/products.json` API，实际抓取成功。

## 1. 项目一句话说明

LINKSMITH 是面向美国 30-65 岁中高收入男性的高尔夫配件与生活方式独立站，主营球标、毛巾、收纳、礼盒、训练用品和旅行包，价格带 **$39-$200**，归属美国科罗拉多州。

## 2. 当前真实状态

### 已完成

- Next.js 14 App Router 前端与 `output: 'export'` 静态导出配置。
- **4 大分类**：Golf Essentials · Golf Organization · Golf Gifts · Golf Training。
- **90 个真实商品**：从 4 个 Shopify 店铺通过 `/products.json` API 抓取，含真实标题、价格、SKU、规格、变体、图片。
- **90 张真实商品图片**：下载到 `public/products/`，通过 `/products/<hash>.<ext>` 路径引用。
- **8 张真实场景图片**：从 Unsplash 下载到 `public/scenes/`，用于首页 Hero、分类卡、故事带、About 页。
- 首页：Hero "Elevate Your Golf Experience" + 真实背景图 + 4 分类卡 + New Arrivals + 精选商品 + 故事带 + 评价 + 邮件订阅 + 支付图标栏。
- Shop 页面：分类筛选、属性标签、价格滑块、搜索、排序。
- 商品详情页：图廊、变体选择、规格表、加购、相关推荐。
- 购物车（抽屉 + 独立页）、三步结账（含支付图标栏）。
- Mock 注册/登录/登出（双栏布局 + 品牌图 + 支付图标信任栏）。
- Nav：搜索图标（inline 展开）+ 用户图标 + 购物袋图标 + 数量徽章。
- 品牌故事页（真实场景图）。
- **四个法律页全部重写**：
  - Privacy Policy（12 节）：CPA + CAN-SPAM + 法律依据 + 敏感数据 + GPC + 第三方链接
  - Terms of Service（16 节）：FTC Mail/Internet Order Rule + 仲裁 + 赔偿 + 不可抗力 + UGC
  - Shipping Policy（9 节）：FTC 30 天合规 + P.O. Box/APO/FPO + 地址修改
  - Refund & Returns Policy（11 节）：7 天退货 + 退货运费 + 20% 补货费 + FTC 合规
- LegalPage 组件已删除律师审核提示框。
- 退款政策全站统一 7 天（ProductView 徽章同步）。
- ProductCard 对齐修复：`line-clamp-2` 标题高度统一 + `mt-auto` 底部对齐 + `w-full` 按钮宽度统一。
- 星级保留一位小数：`product.rating.toFixed(1)`。
- 运费与政策一致：$6.95（`format.ts`）。
- 爬虫三阶段脚本：scrape.mjs（Shopify API）→ clean.mjs → import.mjs。
- API 数据契约和替换真实后端的接口边界。
- 商品清洗已过滤 `SOLD OUT` 标题并按分类去除同名商品，90 个商品 ID 全部唯一。
- `npm run build` 通过：103 个静态页面，零编译错误。

### 仍是半成品的部分

- 商品描述来自 Shopify 原始 HTML（已去标签），部分可能需人工润色。
- 爬虫 `scrape.mjs` 中 tourstriker.com 首次请求 429 限流，后续未重试（tourstriker 产品未导入）。
- gifts 分类 16 个（差 4 个到 20），可补充更多 Shopify 店铺。
- 商品只有 1 张图片（抓取时为节省时间只下载了首图）。
- `MockApi` 密码明文存 localStorage，未接入真实后端。
- Checkout 只是模拟支付，不会真实扣款。
- 尚未接入 Stripe、Shopify 或其他真实支付/电商后端。
- 法律页已删除律师审核提示框，但正式发布前仍须科罗拉多州执业律师复核。

## 3. 本次交接前的构建验证

2026-07-22 `npm run build` 结果：

```
✓ Compiled successfully
✓ 103 static pages generated
✓ Zero type errors
✓ Zero lint errors
```

静态预览（`python -m http.server 4173 --directory out`）全部 10 个页面 200 OK：

| 页面 | 状态 | 大小 |
|---|---|---|
| `/` | 200 | 24,958 bytes |
| `/shop/` | 200 | 14,801 bytes |
| `/refund/` | 200 | 25,547 bytes |
| `/privacy/` | 200 | 32,909 bytes |
| `/terms/` | 200 | 30,166 bytes |
| `/shipping/` | 200 | 23,060 bytes |
| `/account/` | 200 | 18,520 bytes |
| `/checkout/` | 200 | 14,926 bytes |
| `/about/` | 200 | 19,846 bytes |
| `/product/essentials-caddy-golf-towel-xl/` | 200 | 26,621 bytes |

## 4. 技术栈与运行方式

### 技术栈

- Next.js `14.2.35`
- React `18.3.1`
- TypeScript
- Tailwind CSS `3.4.x`
- Zustand `4.5.x`
- Framer Motion `11.x`
- Playwright `1.47.x`
- Next.js `output: 'export'` 静态导出

### 安装与开发

```powershell
Set-Location 'D:\codex-project\web15'
npm install
npm run dev
```

默认开发地址：`http://localhost:3000`

### 构建与静态预览

```powershell
npm run build
Set-Location 'D:\codex-project\web15\out'
python -m http.server 4173
```

静态预览地址：`http://localhost:4173`

## 5. 页面与路由

| 路由 | 作用 |
|---|---|
| `/` | 首页（Hero + 分类 + 精选 + 新品 + 故事 + 评价 + 订阅 + 支付图标） |
| `/shop/` | 商品列表、筛选、搜索和排序 |
| `/product/[id]/` | 静态生成的商品详情 |
| `/cart/` | 购物车页面 |
| `/checkout/` | 三步模拟结账（含支付图标栏） |
| `/account/` | Mock 注册/登录/账号（双栏布局 + 品牌图） |
| `/about/` | 品牌故事（真实场景图） |
| `/privacy/` | 隐私政策（12 节，CPA + CAN-SPAM） |
| `/refund/` | 退款政策（11 节，7 天退货） |
| `/shipping/` | 配送政策（9 节，FTC 合规） |
| `/terms/` | 服务条款（16 节，FTC + 仲裁） |

404 页面位于 `src/app/not-found.tsx`。

## 6. 关键架构

### 数据访问边界

全站 UI 通过 `src/lib/api/types.ts` 定义的 `ApiClient` 契约访问数据。

当前入口：

```text
src/lib/api/client.ts
  -> export const api: ApiClient = new MockApi()
```

接入真实后端时，新增 `HttpApi`，然后在 `client.ts` 切换实现，UI 零改动。

### 商品数据

- `src/lib/data/crawled.ts`：90 个真实商品，从 Shopify 店铺抓取并清理重复/售罄记录，含真实标题/价格/SKU/规格/变体/图片。
- `src/lib/data/products.ts`：仅导出 `categories`、`colorSwatch`、`allProducts`（= `crawledProducts`）和 `getCategory`。旧 62 个 SVG 占位商品已删除。
- `src/lib/data/placeholder.ts`：SVG 占位图工具函数（`productImage`、`sceneImage`），首页/About 已不再使用，但函数保留。
- `src/lib/format.ts`：USD 格式化、科州税率 2.9%、运费 $6.95（$75+ 免邮）。
- `public/products/`：90 张真实商品图片。
- `public/scenes/`：8 张真实高尔夫场景照片。

### 状态管理

- `src/lib/store/cart.ts`：购物车（Zustand + persist）。
- `src/lib/store/auth.ts`：账号状态（Zustand + persist）。
- `src/lib/store/ui.ts`：购物车抽屉状态。

主要本地存储键：
- `linksmith-users`
- `linksmith-session`
- `linksmith-auth`
- `linksmith-cart`

### 主要组件

- `src/components/Nav.tsx`：导航栏（搜索图标 + 用户图标 + 购物袋图标 + 数量徽章）
- `src/components/Footer.tsx`：页脚（4 列 + 4 分类链接 + 法律链接）
- `src/components/CartDrawer.tsx`：购物车抽屉（Framer Motion 滑入）
- `src/components/ProductCard.tsx`：商品卡片（line-clamp-2 标题 + mt-auto 底部对齐 + 星级 toFixed(1)）
- `src/components/ProductView.tsx`：商品详情（图廊 + 变体 + 规格 + 加购）
- `src/components/Reveal.tsx`：滚动揭示动画
- `src/components/LegalPage.tsx`：法律页布局（标题 + 更新日期 + 正文，无律师提示框）
- `src/components/PaymentIcons.tsx`：6 个支付方式 SVG 图标（Visa/Mastercard/Amex/PayPal/ApplePay/GooglePay）

## 7. 已确认的设计规范

- 品牌：`LINKSMITH`
- 主色 Navy：`#1B2A41`
- Steel：`#33507A`
- Camel：`#C99E6A`
- Camel Dark：`#B0824C`
- Sand：`#F6F2EA`
- Cream：`#FBF8F1`
- Ink：`#1C2431`
- Muted：`#7A8290`
- Line：`#E4DDCF`
- 标题字体：Fraunces
- 正文字体：Inter
- CTA：Camel 背景 + Navy 文字
- 价格：Camel 色
- 深色区块：Navy
- 暖色区块：Sand/Cream

详细规范见 `docs/design-spec.md`。

## 8. 商品分类与分布

### 4 大分类

| 分类 | slug | 价格带 | 商品数 |
|---|---|---|---|
| Golf Essentials | `essentials` | $39-$69 | 25 |
| Golf Organization | `organization` | $49-$150 | 24 |
| Golf Gifts | `gifts` | $49-$200 | 16 |
| Golf Training | `training` | $39-$150 | 25 |
| **总计** | | | **90** |

### 商品来源

| Shopify 店铺 | 贡献商品数 |
|---|---|
| golfswag.com | 29 |
| superstrokeusa.com | 23 |
| eyelinegolf.com | 21 |
| golftrainingaids.com | 2 |
| tourstriker.com | 18（首次 429 限流，未重试） |

## 9. 爬虫流水线

相关文件：

- `scripts/crawler/targets.json` — Shopify 店铺列表 + 价格带
- `scripts/crawler/scrape.mjs` — Stage 1：通过 `/products.json` API 抓取
- `scripts/crawler/clean.mjs` — Stage 2：去重 + 价格归一化 + 验证
- `scripts/crawler/import.mjs` — Stage 3：映射到 Product 契约 + 复制图片 + 写 crawled.ts
- `scripts/crawler/generate-products.mjs` — 备用：生成 85 个带 SVG 图的占位商品（已不使用）
- `scripts/download-scenes.mjs` — 下载 Unsplash 场景图到 `public/scenes/`
- `docs/crawler-plan.md`

命令：

```powershell
npm run crawl          # 抓取
npm run crawl:clean    # 清洗
npm run crawl:import   # 导入
```

### 爬虫架构

`scrape.mjs` 通过 Shopify `/products.json` API 直接获取 JSON 数据（无需 HTML 解析），自动按关键词分类，下载商品首图到 `raw/images/`。

`STORES` 数组定义在 `scrape.mjs` 内部（不在 `targets.json` 中），添加新店铺只需往数组追加 URL。

`clean.mjs` 读取 `targets.json` 中的 `priceBands` 做价格归一化。

`import.mjs` 将清洗后的记录映射为 `Product` 类型，复制图片到 `public/products/`，写入 `src/lib/data/crawled.ts`。

## 10. 政策合规

### 退款政策（7 天）

- 全站所有 "30-day" 已改为 "7-day"。
- `refund/page.tsx`：11 节，含退货运费责任、20% 补货费、FTC 合规。
- `ProductView.tsx`：退货徽章 "✓ 7-day returns"。

### 法律页更新日期

所有政策页 `updated` 日期已改为 `July 22, 2026`。

### LegalPage 组件

`LegalPage.tsx` 已删除律师审核提示框，只保留标题 + 更新日期 + 正文。

### 合规覆盖

| 法规 | 覆盖位置 |
|---|---|
| Colorado Privacy Act (CPA) | Privacy §4 |
| CAN-SPAM Act | Privacy §8 |
| FTC Mail/Internet Order Rule | Terms §5, Shipping §3, Refund §10 |
| Colorado 管辖 | Terms §14 |
| 仲裁条款 | Terms §13 |
| 赔偿条款 | Terms §11 |
| 不可抗力 | Terms §12 |

## 11. 后续工作建议

### P0 - 真实后端与支付

- 按 `docs/api-contract.md` 实现 `HttpApi`。
- 将 session 从 `localStorage` 迁移到 httpOnly cookie/JWT。
- 接入 Stripe 支付。
- 密码从明文改为 bcrypt/argon2 哈希。

### P1 - 商品完善

- 补充 tourstriker.com 商品（需延迟重试 429）。
- 为每个商品下载多张图片（当前只有首图）。
- gifts 分类补充到 20+。
- 人工润色 Shopify 原始描述。

### P2 - 前端质量

- 结账表单添加 JS 字段校验。
- 搜索扩展到匹配 description。
- 添加"忘记密码"流程。
- 添加商品评价系统。

### P3 - 发布

- 重新执行 `npm run build`。
- 配置生产域名、缓存、监控。
- 法律页经科罗拉多州执业律师复核。
- 替换爬虫商品图片为自有/授权素材（如需商用）。

## 12. 修改时必须保持的约定

1. 商品和账号数据优先走 `ApiClient`，不要散落到页面组件。
2. 保持 `output: 'export'` 静态导出约束。
3. 新增商品字段时，先修改 `types.ts` 契约，再修改 Mock/Http 实现和 UI。
4. 不要把演示支付描述成真实支付。
5. 不要自动更改已确认的品牌设计。
6. 不要删除现有未跟踪文件或覆盖用户修改。
7. 退款政策保持 7 天，不要改回 30 天。
8. 运费保持 $6.95（与 Shipping Policy 一致）。
9. 任何"已修复""已构建"结论，须附带本轮验证命令结果。

## 13. 推荐阅读顺序

1. `OPENCODE_HANDOVER.md`（本文）
2. `docs/design-spec.md`
3. `docs/api-contract.md`
4. `docs/crawler-plan.md`
5. `docs/implementation-plan.md`

## 14. 可直接复制到新对话的提示词

```text
请接手这个已有前端的项目，并先阅读交接文档再操作。

项目路径：D:\codex-project\web15
主交接文档：D:\codex-project\web15\OPENCODE_HANDOVER.md

这是 LINKSMITH 高尔夫配件与生活方式品牌独立站，面向美国 30-65 岁中高收入高尔夫爱好者。

技术栈：
- Next.js 14 App Router
- React 18
- TypeScript
- Tailwind CSS
- Zustand
- Framer Motion
- output: 'export' 静态导出

请先完成以下只读检查：

1. 阅读 D:\codex-project\web15\OPENCODE_HANDOVER.md。
2. 执行 git status --short。
3. 注意当前仓库没有基线提交，项目文件全部处于未跟踪状态。不要执行 git clean、git reset --hard 或任何可能删除现有文件的命令。
4. 阅读与当前任务直接相关的源码和 docs 文档。
5. 如果任务涉及页面，启动 npm run dev，并在桌面端和移动端实际渲染验证。

设计方向已经确认，除非我明确要求，否则不要重新设计品牌：

- Navy：#1B2A41
- Camel：#C99E6A
- 标题字体：Fraunces
- 正文字体：Inter

当前项目状态：

- 商店共有 90 个真实商品 SKU，从 Shopify 店铺抓取并清理重复/售罄记录。
- 商品数据、账号、购物车和结账使用前端 Mock。
- 商品图片是真实图片（下载到 public/products/）。
- 场景图片是真实高尔夫照片（下载到 public/scenes/）。
- 尚未接入真实后端和真实支付。
- 爬虫配置已切换到 Shopify products.json API，实际抓取成功。
- 退款政策已统一为 7 天。
- 四个政策页已按 CPA + CAN-SPAM + FTC 最严格标准重写。
- LegalPage 已删除律师审核提示框。
- 运费 $6.95，$75+ 免邮。
- ProductCard 已修复对齐（line-clamp-2 + mt-auto + w-full）。
- 星级保留一位小数（toFixed(1)）。
- 商品清洗已过滤售罄标题并去除同分类重复标题，90 个商品 ID 全部唯一。
- npm run build 通过：103 页，零错误。

我接下来要做的任务是：

【在这里填写具体任务】

请先用几句话确认你理解了项目类型、当前完成度、风险和准备采取的步骤，然后再开始修改。
```

---

若本文与旧 `HANDOVER.md` 在商品数量、分类或验证结果上冲突，以本文和当前代码/运行结果为准。
