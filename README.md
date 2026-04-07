# 前端项目 (fronted)

身份验证系统前端，基于 Vue 3 + Vite + Element Plus。

## 依赖总览

| 包名 | 版本 | 用途 |
|------|------|------|
| vue | ^3.5.0 | 框架核心 |
| vue-router | ^4.5.0 | 路由管理 |
| pinia | ^2.3.0 | 状态管理 |
| axios | ^1.7.0 | HTTP 客户端 |
| element-plus | ^2.9.0 | UI 组件库 |
| @element-plus/icons-vue | ^2.3.0 | 图标集 |
| vite | ^6.2.0 | 构建工具 (dev) |
| @vitejs/plugin-vue | ^5.2.0 | Vite Vue 插件 (dev) |

## 快速开始

```bash
# 安装依赖（使用 package-lock.json 锁定版本）
npm ci

# 启动开发服务器
npm run dev

# 构建生产包
npm run build
```

## 环境变量

| 变量 | 默认值 | 说明 |
|------|--------|------|
| VITE_BACKEND_URL | http://192.168.1.100:8000 | 后端/边缘端地址，用于开发代理 |

## 目录结构

```
src/
├── api/          # Axios 封装与各接口模块
├── components/   # 公共组件
├── router/       # 路由配置
├── stores/       # Pinia 状态管理
└── views/        # 页面组件
```
