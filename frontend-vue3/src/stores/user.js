import {defineStore} from 'pinia'
// 引入请求实例（即你之前封装的 myAxios）
import myAxios from '@/utils/request'

// 演示
// 定义并导出 Store（推荐使用 setup 语法，更灵活）
export const useUserStore = defineStore('user', {
    // ========== 1. 状态 ==========
    state: () => ({
        // 用户基本信息
        userInfo: {
            id: '',
            username: '',
            avatar: '',
            token: ''
        },
        // 登录状态
        isLogin: false,
        // 侧边栏折叠状态
        sidebarCollapsed: false,
        // 加载状态（用于异步操作）
        loading: false
    }),

    // ========== 2. 计算属性 ==========
    getters: {
        // 示例：获取用户昵称（处理空值）
        userNickname: (state) => state.userInfo.username || '未登录用户',
        // 示例：判断是否为管理员（根据业务扩展）
        isAdmin: (state) => state.userInfo.role === 'admin'
    },

    // ========== 3. 方法 ==========
    actions: {
        // 同步操作：更新用户信息
        updateUserInfo(info) {
            this.userInfo = {...this.userInfo, ...info}
            this.isLogin = !!info.token // 有 token 则标记为已登录
        },

        // 同步操作：切换侧边栏状态
        toggleSidebar() {
            this.sidebarCollapsed = !this.sidebarCollapsed
        },

        // 同步操作：退出登录
        logout() {
            this.userInfo = {id: '', username: '', avatar: '', token: ''}
            this.isLogin = false
            // 清除本地存储（可选）
            localStorage.removeItem('token')
        },

        // 异步操作：登录请求（结合你封装的 axios）
        async login(formData) {
            try {
                this.loading = true // 开启加载状态
                // 调用接口
                const res = await myAxios.post('/api/login', formData)
                // 更新状态
                this.updateUserInfo({
                    token: res.token,
                    username: res.username,
                    id: res.id,
                    avatar: res.avatar
                })
                // 存储 token 到本地（可选，也可通过持久化插件）
                localStorage.setItem('token', res.token)
                return res // 返回结果给业务层
            } catch (error) {
                console.error('登录失败：', error)
                throw error // 抛出错误，让业务层捕获
            } finally {
                this.loading = false // 关闭加载状态
            }
        },

        // 异步操作：获取用户详情
        async fetchUserInfo() {
            try {
                this.loading = true
                const res = await myAxios.get('/api/user/info')
                this.updateUserInfo(res)
                return res
            } catch (error) {
                console.error('获取用户信息失败：', error)
                // 若获取失败，判定为登录态失效，退出登录
                this.logout()
                throw error
            } finally {
                this.loading = false
            }
        }
    },

    // ========== 4. 持久化配置（需安装 pinia-plugin-persistedstate） ==========
    persist: {
        // 存储位置：localStorage / sessionStorage
        storage: localStorage,
        // 指定需要持久化的字段（按需选择，避免全量存储）
        paths: ['userInfo', 'sidebarCollapsed']
    }
})
