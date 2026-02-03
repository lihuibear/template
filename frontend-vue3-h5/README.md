# Vue 3 + Vant 4 移动端 H5 模板

这是一个基于 Vue 3 和 Vant 4 的现代化移动端 H5 项目模板，集成了常用的开发工具和最佳实践，帮助您快速启动新项目。

## ✨ 特性

- **Vue 3** - 使用 Composition API 和 `<script setup>`
- **Vite** - 快速的构建工具，支持热重载
- **Vue Router** - 路由管理，支持 History 模式
- **Pinia** - 现代化的 Vue 状态管理
- **Vant 4** - 轻量、可靠的移动端组件库
- **Axios** - HTTP 请求封装和拦截器
- **环境配置** - 多环境变量管理
- **代码规范** - 统一的状态码管理和错误处理

## 📋 技术栈

| 技术 | 版本 | 说明 |
|------|------|------|
| Vue | ^3.5.24 | 核心框架 |
| Vite | ^7.2.4 | 构建工具 |
| Vue Router | ^5.0.0 | 路由管理 |
| Pinia | ^3.0.4 | 状态管理 |
| Vant | ^4.9.22 | 移动端 UI 组件库 |
| Axios | ^1.13.4 | HTTP 客户端 |
| Pinia Plugin Persistedstate | ^4.7.1 | 状态持久化 |

## 🚀 快速开始

### 安装依赖

```bash
npm install
```


### 开发环境运行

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


## 🏗️ 项目结构

```
src/
├── api/                 # API 接口定义
├── assets/             # 静态资源
├── components/         # 公共组件
├── constant/           # 常量定义
├── layouts/            # 布局组件
├── router/             # 路由配置
├── stores/             # Pinia 状态管理
├── utils/              # 工具函数
├── views/              # 页面组件
├── App.vue             # 根组件
└── main.js             # 入口文件
```


## 🔧 配置说明

### 环境变量

项目支持多环境配置：

- `.env` - 默认环境
- `.env.development` - 开发环境
- `.env.production` - 生产环境

示例：
```
VITE_API_URL="https://api.example.com"
VITE_PORT=3000
VITE_PUBLIC_PATH="/"
```


### API 请求封装

使用 `myAxios.js` 封装了统一的请求拦截器和响应拦截器：

- 自动携带 Token
- 统一错误处理
- Token 过期自动跳转登录
- 支持多环境配置

### 路由管理

- 使用 History 模式，去除 URL 中的 `#` 号
- 集成路由守卫，实现登录验证
- 支持路由持久化

### 状态管理

- 使用 Pinia 作为状态管理方案
- 集成 `pinia-plugin-persistedstate` 实现状态持久化
- 统一的用户状态管理

## 📁 主要功能模块

### 1. API 层设计

```javascript
// src/api/demo.js
export const getDemoAPI = (data) => {
    return myAxios({
        method: 'POST',
        url: '/api/demo',
        data
    })
}
```


### 2. 状态管理

```javascript
// src/stores/user.js
export const useUserStore = defineStore('user', {
    state: () => ({
        userInfo: {
            id: '',
            username: '',
            avatar: '',
            token: ''
        },
        isLogin: false
    }),
    // ...
})
```


### 3. 常量管理

```javascript
// src/constant.js
export const HttpStatus = {
    OK: 200,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    // ...
};
```


## 🛠️ 开发规范

- 使用 ESLint 和 Prettier 保证代码风格一致性
- API 请求统一使用封装的 axios 实例
- 状态管理使用 Pinia
- 路由使用命名规范，避免重复

## 🚀 部署

构建后的文件会输出到 `dist` 目录，可以直接部署到静态服务器。

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个模板！

---

这个模板为您提供了一个完整的 Vue 3 + Vant 4 开发环境，包含了现代移动端 Web 应用所需的核心功能，您可以在此基础上快速构建您的应用。
