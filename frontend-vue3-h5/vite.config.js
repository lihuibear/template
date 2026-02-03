import {defineConfig, loadEnv} from 'vite'
import vue from '@vitejs/plugin-vue'
import {fileURLToPath, URL} from 'node:url'

/**
 * Vite 配置文件
 * 支持多环境变量、接口代理、路径别名、构建优化等核心功能
 * @param {Object} params - Vite 配置参数
 * @param {string} params.mode - 当前环境（development/production/test）
 * @returns {Object} Vite 最终配置
 */
export default defineConfig(({mode}) => {
    // 加载环境变量（只加载 VITE_ 前缀的变量）
    // 参数：环境模式、环境文件目录、变量前缀
    const env = loadEnv(mode, process.cwd(), 'VITE_')

    return {
        // ======================== 基础配置 ========================
        // 项目根目录（默认 process.cwd()）
        root: process.cwd(),
        // 项目基准路径（用于部署，如非根目录 /admin/）
        base: env.VITE_PUBLIC_PATH || '/',
        // 插件配置
        plugins: [
            vue() // Vue3 官方插件
        ],

        // ======================== 开发服务器配置 ========================
        server: {
            // 开发服务器端口
            port: Number(env.VITE_PORT) || 3000,
            // 自动打开浏览器
            open: env.VITE_OPEN_BROWSER === 'true',
            // 允许外部访问（局域网）
            host: '0.0.0.0',
            // 接口代理配置（解决跨域）
            proxy: {
                // 匹配以 /api 开头的请求
                '/api': {
                    // 目标后端接口地址（从环境变量读取）
                    target: env.VITE_API_URL,
                    // 开启跨域
                    changeOrigin: true,
                    // 忽略 HTTPS 证书错误（开发环境）
                    secure: false,
                    // 路径重写
                    rewrite: (path) => path.replace(/^\/api/, '/testApi/api')
                    // 若需移除 /api 前缀，使用：path.replace(/^\/api/, '')
                }
            }
        },

        // ======================== 路径解析配置 ========================
        resolve: {
            // 路径别名（@ 指向 src 目录）
            alias: {
                '@': fileURLToPath(new URL('./src', import.meta.url)),
                // 可选：补充常用别名
                '@assets': fileURLToPath(new URL('./src/assets', import.meta.url)),
                '@components': fileURLToPath(new URL('./src/components', import.meta.url))
            },
            // 省略文件扩展名（导入时无需写 .vue/.js）
            extensions: ['.vue', '.js', '.jsx', '.json']
        },

        // ======================== 构建配置 ========================
        build: {
            // 输出目录（按环境区分，如 dist_development/dist_production）
            outDir: `dist_${mode}`,
            // 静态资源目录
            assetsDir: 'static',
        },

    }
})
