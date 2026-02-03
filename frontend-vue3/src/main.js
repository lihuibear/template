import {createApp} from 'vue'
import './style.css'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import {createPinia} from 'pinia'
// 持久化插件（可选）
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import router from './router' // 引入路由配置

const app = createApp(App)
const pinia = createPinia()
// 注册持久化插件（可选）
pinia.use(piniaPluginPersistedstate)
app.use(router)
app.use(ElementPlus)
app.mount('#app')
