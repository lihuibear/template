
# 全技术栈项目模板仓库

这是一个覆盖**前端、后端、全栈**的综合性项目模板仓库，提供开箱即用的各类项目模板，集成各技术栈的最佳实践和常用工具链，帮助开发者快速启动不同类型的项目开发。

## 📚 模板列表


## ✨ 核心优势

- **全栈覆盖**：涵盖前端、后端、全栈多类型模板，满足不同开发场景
- **开箱即用**：集成各技术栈核心能力（路由、状态管理、ORM、权限等），无需重复配置
- **规范统一**：内置代码规范、目录结构、接口管理等行业最佳实践
- **版本可控**：所有模板依赖均使用稳定版本，避免版本兼容问题
- **灵活扩展**：可根据业务需求快速替换组件库、中间件、数据库等核心依赖

## Vue 3 通用前端模板

### 📋 技术栈详情
| 技术 | 版本 | 说明 |
|------|------|------|
| Vue | ^3.5.24 | 核心框架 |
| Vite | ^7.2.4 | 构建工具 |
| Vue Router | ^5.0.0 | 路由管理 |
| Pinia | ^3.0.4 | 状态管理 |
| Vant | ^4.9.22 | 移动端 UI 组件库（可选） |
| Element Plus | ^2.13.1 | 桌面端 UI 组件库（可选） |
| Axios | ^1.13.4 | HTTP 客户端 |
| Pinia Plugin Persistedstate | ^4.7.1 | 状态持久化 |

### 🚀 快速开始
#### 环境准备
确保本地安装了 Node.js (>=16.0.0) 和 npm/yarn/pnpm。

#### 安装依赖
```bash
# npm
npm install

# yarn
yarn install

# pnpm (推荐)
pnpm install
```

#### 开发环境运行
```bash
npm run dev
```

#### 构建生产版本
```bash
npm run build
```

#### 预览生产版本
```bash
npm run preview
```

### 🏗️ 项目结构
```
src/
├── api/                 # API 接口定义与封装
├── assets/             # 静态资源（图片、样式、字体等）
├── components/         # 公共通用组件
├── constant/           # 常量定义（状态码、枚举等）
├── layouts/            # 页面布局组件
├── router/             # 路由配置与守卫
├── stores/             # Pinia 状态管理模块
├── utils/              # 工具函数（请求封装、格式化等）
├── views/              # 业务页面组件
├── App.vue             # 根组件
└── main.js             # 项目入口文件
```

### 🔧 核心配置说明
#### 多环境变量
支持不同环境的配置隔离，文件对应关系：
- `.env` - 默认环境（所有环境通用）
- `.env.development` - 开发环境
- `.env.production` - 生产环境
- `.env.test` - 测试环境（可选扩展）

示例配置：
```
# 接口基础地址
VITE_API_URL="https://api.example.com"
# 开发服务器端口
VITE_PORT=3000
# 构建公共路径
VITE_PUBLIC_PATH="/"
```

#### API 请求封装
`src/utils/myAxios.js` 实现了统一的请求层封装：
- 请求拦截：自动携带 Token、统一请求头
- 响应拦截：统一错误码处理、Token 过期自动跳转登录
- 异常捕获：全局请求异常提示，避免页面崩溃

#### 路由管理
- 采用 History 模式，去除 URL 中的 `#` 号
- 内置路由守卫：实现登录验证、权限控制、页面跳转拦截
- 支持路由懒加载，优化首屏加载速度

#### 状态管理
- 基于 Pinia 实现模块化、类型安全的状态管理
- 集成持久化插件，实现状态本地存储（localStorage/sessionStorage）
- 统一管理用户信息、全局配置、业务状态等核心数据

### 📁 核心功能示例
#### 1. API 接口调用
```javascript
// src/api/demo.js
import myAxios from '@/utils/myAxios'

// 示例：POST 请求
export const getDemoList = (params) => {
    return myAxios({
        method: 'POST',
        url: '/api/demo/list',
        data: params
    })
}

// 示例：GET 请求
export const getDemoDetail = (id) => {
    return myAxios({
        method: 'GET',
        url: `/api/demo/detail/${id}`
    })
}
```

#### 2. Pinia 状态管理
```javascript
// src/stores/user.js
import { defineStore } from 'pinia'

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
    actions: {
        // 登录操作
        login(userData) {
            this.userInfo = { ...userData }
            this.isLogin = true
        },
        // 退出登录
        logout() {
            this.userInfo = {}
            this.isLogin = false
            // 清除本地持久化数据
            this.$reset()
        }
    },
    // 开启状态持久化
    persist: {
        key: 'user-store',
        storage: localStorage // 可选：sessionStorage
    }
})
```

#### 3. 全局常量管理
```javascript
// src/constant/http.js
// HTTP 状态码常量
export const HttpStatus = {
    OK: 200,          // 请求成功
    UNAUTHORIZED: 401, // 未授权/Token 过期
    FORBIDDEN: 403,    // 权限不足
    NOT_FOUND: 404,    // 资源不存在
    SERVER_ERROR: 500  // 服务器内部错误
};

// 请求方法常量
export const RequestMethod = {
    GET: 'GET',
    POST: 'POST',
    PUT: 'PUT',
    DELETE: 'DELETE'
};
```

### 🛠️ 开发规范
- 代码风格：使用 ESLint + Prettier 统一规范，提交前自动格式化
- 接口规范：所有 API 请求必须通过封装的 axios 实例调用，禁止直接使用原生 axios
- 组件规范：公共组件放在 `components` 目录，页面组件放在 `views` 目录，禁止交叉存放
- 状态规范：页面内状态用组件自身响应式数据，全局状态用 Pinia，禁止滥用全局状态

### 🚀 部署说明
- 前端构建：执行 `npm run build` 生成 `dist` 目录，可直接部署到 Nginx/Apache 等静态服务器
- 环境适配：部署时可通过替换 `.env.production` 文件修改生产环境配置
- 性能优化：建议开启 Gzip 压缩、CDN 加速等优化手段

## 📖 后续规划
- 完善各类型模板的开发与文档
- 提供模板快速生成脚本，一键创建项目
- 定期更新依赖版本，修复已知问题
- 增加模板使用示例和最佳实践指南

## 🤝 贡献指南
欢迎提交 Issue 和 Pull Request 来改进模板：
1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/xxx`)
3. 提交修改 (`git commit -m 'add: xxx功能'`)
4. 推送分支 (`git push origin feature/xxx`)
5. 打开 Pull Request

## 📄 许可证
本仓库所有模板基于 MIT 许可证开源，可自由使用、修改和分发。
