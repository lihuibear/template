import {createRouter, createWebHistory} from 'vue-router'
import Home from "@/views/Home.vue";
import HelloWorld from "@/components/HelloWorld.vue";
import Login from "@/views/Login.vue";


// 路由规则配置（优化点：修复重复name、规范路径命名）
const routes = [
    {
        path: '/',          // 根路径
        name: 'Home',       // 唯一名称（原/home路由重复name，已修改）
        component: Home
    },
    {
        path: '/home',      // 备用首页路径
        name: 'HomeBackup', // 修复重复的name，避免路由冲突
        component: Home
    },
    // {
    //     path: '/hello-world', // 规范路径命名（用短横线而非驼峰，符合URL规范）
    //     name: 'HelloWorld',
    //     component: HelloWorld
    // },
    //添加登录页路由（配合路由守卫使用）
    {
        path: '/login',
        name: 'Login',
        component: Login
    },

]

// 创建路由实例（核心修改：切换到History模式，去掉#号）
const router = createRouter({
    // 替换 createWebHashHistory 为 createWebHistory
    // import.meta.env.BASE_URL 适配Vite的base配置，避免部署路径问题
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
});

// 可选：完善全局路由守卫（修复原代码语法错误，补充完整逻辑）
router.beforeEach(async (to, from, next) => {
    const token = localStorage.getItem("token");

    // 1. 未登录：强制跳转到登录页（排除登录页本身，避免死循环）
    if (to.name !== "Login" && !token) {
        next({name: "Login"});
        return;
    }

    // 2. 已登录：禁止重复进入登录页
    if (to.name === "Login" && token) {
        next({name: "Home"});
        return;
    }

    // 3. 正常跳转
    next();
});

// 全局后置守卫：路由切换后执行（可用于埋点、页面标题修改等）
router.afterEach((to) => {
    // 示例：修改页面标题
    document.title = to.name ? `${to.name} - 我的Vue3项目` : 'Vue3项目';
});

export default router
