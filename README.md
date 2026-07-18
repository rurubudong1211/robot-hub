# Robot Hub

双语机器人采购咨询 MVP。公开站展示授权合作机器人并收集询价；中文管理端负责机器人、类别和询价跟进。

## 技术栈

- Next.js App Router + TypeScript
- Supabase PostgreSQL、Auth、Storage
- Vercel
- 原生 CSS 设计系统

## 本地运行

1. 安装依赖：`npm install`
2. 复制 `.env.example` 为 `.env.local`
3. 在 Supabase 创建欧洲区域项目
4. 依次执行 `supabase/migrations/0001_initial.sql` 与 `0002_seed_categories.sql`
5. 在 Supabase Auth 中手动创建管理员邮箱密码账号
6. 填写环境变量后运行：`npm run dev`

缺少 Supabase 环境变量时，公开站会使用三款虚构机器人展示布局；询价提交与管理端不会伪造持久化成功。

## 环境变量

| 名称 | 用途 |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase 项目 URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | 浏览器/SSR 发布密钥 |
| `SUPABASE_SERVICE_ROLE_KEY` | 仅服务端用于公开询价写入，禁止暴露到浏览器 |
| `NEXT_PUBLIC_SITE_URL` | 站点绝对地址，用于 SEO 与站点地图 |

## 常用命令

- `npm run dev`：开发服务器
- `npm run build`：生产构建
- `npm run lint`：代码检查
- `npm test`：关键规则测试

## 正式开放前清单

- 删除 `lib/content.ts` 中的三款虚构产品，或确保 Supabase 已录入 6–12 款真实授权产品
- 将隐私政策与使用条款中的所有方括号占位信息替换，并完成专业审阅
- 替换页脚中的占位邮箱和运营主体
- 配置 Supabase 环境变量、欧洲数据区域、`robot-images` 存储桶和管理员账号
- 验证询价写入、管理员登录、图片上传与删除快照行为
- 重新评估 Vercel Hobby 商业使用条款风险以及 Supabase Free 无自动备份风险

## 已接受的 MVP 风险

完整决策见 `docs/PRODUCT_SPEC.md`。当前明确不做邮件通知、访问分析、验证码、蜜罐、频率限制、询价自动删除、同意记录留痕、询价导出、回收站或审计日志。
