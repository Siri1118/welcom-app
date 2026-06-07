# Welcome / WEIcoME MVP

Welcome 是服务于大型设计会议的 Web H5 移动端网页小程序原型，核心理念是 `From ME to WE`。当前第一阶段实现了前端原型、Node.js + Express 后端、Supabase PostgreSQL 建表脚本和演示种子数据。

## 目录

```text
src/                # React + Vite 前端
server/             # Express + TypeScript 后端
supabase/schema.sql # Supabase 建表 SQL
supabase/seed.sql   # 演示数据 SQL
```

## 启动前端

```bash
npm install
npm run dev
```

默认访问：

```text
http://localhost:3000
```

前端环境变量写在 `.env.local`：

```bash
VITE_API_BASE_URL=http://localhost:3001/api/v1
```

## 启动后端

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

后端默认运行在：

```text
http://localhost:3001
```

健康检查：

```text
http://localhost:3001/health
```

## 创建 Supabase 项目

1. 打开 [Supabase](https://supabase.com/) 并创建新项目。
2. 进入项目的 `Project Settings -> API`。
3. 复制 `Project URL`、`anon public key`、`service_role key`。
4. 在 `server/.env` 填入环境变量。

`server/.env` 示例：

```bash
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SUPABASE_ANON_KEY=your-anon-key
PORT=3001
APP_ORIGIN=http://localhost:3000
ADMIN_TOKEN=welcome-admin-demo
```

注意：不要把真实密钥提交到 Git。

## 执行数据库 SQL

在 Supabase 控制台进入 `SQL Editor`：

1. 新建 query，粘贴并执行 `supabase/schema.sql`。
2. 再新建 query，粘贴并执行 `supabase/seed.sql`。

`schema.sql` 会创建 MVP 所需表：会议、用户、画像、日程、推荐、连接、互动、投票、会后小组、反馈等。

`seed.sql` 会插入一场 Welcome 设计会议和一组演示参会者数据。

## 本地演示流程

1. 启动后端：`cd server && npm run dev`。
2. 启动前端：`npm run dev`。
3. 打开 `http://localhost:3000`。
4. 前端会自动调用 `POST /api/v1/auth/mock-login`，使用演示用户进入会议。
5. 首页查看个人参会卡、同频推荐、推荐理由和破冰话题。
6. 在“连接”中查看推荐对象和连接状态。
7. 在“现场”中发表观点或提问，数据会调用后端 API。
8. 切换到“主办方数据看版”，查看由后端聚合的报名、签到、活跃、互动、匹配和画像分布数据。

如果后端没有启动，前端会显示友好错误提示，并使用本地 mock 数据兜底，不会白屏。

## 构建检查

前端：

```bash
npm run build
npm run lint
```

后端：

```bash
cd server
npm run build
npm run lint
```

## 当前阶段说明

第一阶段先跑通 Welcome MVP 的核心数据闭环：

- 简化登录 / 会议绑定
- 个人画像和参会画像
- 规则生成社交角色
- 规则生成同频推荐、推荐理由和破冰话题
- 连接状态流转
- 简版互动发帖和投票
- 会后议题小组
- 主办方真实聚合数据看板

暂不包含：

- 微信小程序迁移
- 真实 AI
- NFC / 蓝牙硬件
- 复杂权限
- 复杂社区和赞助商分析
