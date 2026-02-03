//main.ts
import {createApp} from 'vue'
// import './style.css'
import App from './App.vue'
import {createPinia} from 'pinia'
// 持久化插件（可选）
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import routes from './router/index.js'
import 'vant/lib/index.css';
import Vant from 'vant'
import * as VueRouter from 'vue-router';

const router = VueRouter.createRouter({
    history: VueRouter.createWebHistory(),
    routes,
})

const app = createApp(App)
const pinia = createPinia()
// 注册持久化插件（可选）
pinia.use(piniaPluginPersistedstate)
app.use(router)
app.use(Vant) // 全局注册 Vant 组件
// app.use(Swipe).use(SwipeItem)
app.mount('#app')
