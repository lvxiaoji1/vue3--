# Vue3 Admin 后台管理系统

基于 Vue3 + TypeScript + Vite 的后台管理系统模板

## 技术栈

- Vue 3 - 渐进式 JavaScript 框架
- TypeScript - JavaScript 的超集
- Vite - 下一代前端构建工具
- Vue Router - 官方路由管理器
- Pinia - 新一代状态管理工具
- Axios - HTTP 请求库
- Element Plus - 基于 Vue 3 的组件库

## 项目结构

```
vue3-houtai/
├── src/
│   ├── api/              # API 接口
│   │   ├── types.ts      # 类型定义
│   │   └── user.ts       # 用户相关接口
│   ├── layout/           # 布局组件
│   │   └── index.vue     # 主布局
│   ├── router/           # 路由配置
│   │   └── index.ts      # 路由定义
│   ├── stores/           # Pinia 状态管理
│   │   └── user.ts       # 用户状态
│   ├── utils/            # 工具函数
│   │   └── request.ts    # Axios 封装
│   ├── views/            # 页面组件
│   │   ├── login/        # 登录页
│   │   └── dashboard/    # 首页
│   ├── App.vue           # 根组件
│   └── main.ts           # 入口文件
├── .env.development      # 开发环境变量
├── .env.production       # 生产环境变量
├── index.html            # HTML 模板
├── package.json          # 依赖配置
├── tsconfig.json         # TS 配置
└── vite.config.ts        # Vite 配置
```

## 功能特性

✅ 用户登录/登出
✅ 路由权限控制
✅ Axios 请求封装（拦截器、错误处理）
✅ Pinia 状态管理
✅ TypeScript 类型支持
✅ Element Plus UI 组件
✅ 响应式布局

## 开始使用

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 说明

- 默认登录页面：`/login`
- 首页：`/dashboard`
- API 代理：开发环境下 `/api` 会代理到 `http://localhost:8080`
- Token 存储在 localStorage 中
- 路由守卫会检查登录状态

## 自定义配置

- 修改 `vite.config.ts` 调整构建配置
- 修改 `.env.*` 文件配置不同环境的 API 地址
- 修改 `src/utils/request.ts` 调整请求拦截逻辑
- 修改 `src/router/index.ts` 添加新的路由
