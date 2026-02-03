import {createRouter, createWebHistory} from 'vue-router'
import Home from "@/views/Home.vue";
import Activity from "@/views/Activity.vue";
import User from "@/views/User.vue";


// 路由规则配置（优化点：修复重复name、规范路径命名）
const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home,
        meta: {
            title: '首页'
        }
    },
    {
        path: '/activity',
        name: 'Activity',
        component: Activity,
        meta: {
            title: '活动'
        }
    },
    {
        path: '/user',
        name: 'User',
        component: User,
        meta: {
            title: '我的'
        }
    },


]
export default routes
