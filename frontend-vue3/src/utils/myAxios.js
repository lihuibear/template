import axios from 'axios'
import {BusinessCode, HttpStatus} from "../constant.js";
import {ElMessage} from "element-plus";


const baseURL = import.meta.env.DEV ? '' : import.meta.env.VITE_API_URL

// 创建axios实例
const myAxios = axios.create({
    baseURL, // 接口地址
    timeout: 5000, // 请求超时时间
    headers: { 'Content-Type': 'application/json;charset=utf-8' }, // 补充编码格式
    withCredentials: false, // 跨域是否携带cookie，根据项目需求调整
})

// 全局请求拦截器
myAxios.interceptors.request.use(
    function (config) {
        // 1. 初始化请求头（避免config.headers为undefined）
        config.headers = config.headers || {};

        // 2. 添加全局请求头(根据项目调整)
        config.headers['Accept'] = 'application/json';
        config.headers['Content-Type'] = 'application/json;charset=utf-8';
        config.headers['Accept-Language'] = 'zh-CN';
        config.headers['Accept-Encoding'] = 'gzip, deflate, br';
        config.headers['Connection'] = 'keep-alive';
        config.headers['Cache-Control'] = 'no-cache';

        // 3. 自动携带Token（前端存储Token的方式，根据项目调整）
        const token = localStorage.getItem('token') || sessionStorage.getItem('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`; // JWT格式，可根据后端要求调整
        }

        return config;
    },
    function (error) {
        // 请求配置阶段的错误处理（增加友好提示）
        console.error('【请求拦截器错误】', error);
        // 可添加全局错误提示，如 ElMessage.error('请求配置异常，请稍后重试')
        ElMessage.error('请求异常，请稍后重试')
        return Promise.reject(error);
    },
);

// 全局响应拦截器
myAxios.interceptors.response.use(
    function (response) {
        const { data } = response;

        // 1. 处理Token无效/未登录场景
        if (data.code === BusinessCode.TOKEN_INVALID) {
            // 1.1 清除本地无效Token，避免重复携带
            localStorage.removeItem('token');
            sessionStorage.removeItem('token');

            // 1.2 避免重复跳转登录页（加防抖）
            if (!window.isRedirecting) {
                window.isRedirecting = true;

                // 1.3 提示用户并跳转登录页
                // 可替换为你项目中的提示组件（如ElMessage/Toast）
                ElMessage.warning('登录状态已过期，请重新登录');

                // 跳转登录页（保留当前页面地址，方便登录后返回）
                const currentPath = encodeURIComponent(window.location.href);
                window.location.href = `/login?redirect=${currentPath}`;

                // 重置防抖标记
                setTimeout(() => {
                    window.isRedirecting = false;
                }, 1000);
            }

            // 抛出错误，让业务层catch能捕获到
            return Promise.reject(new Error('登录状态已过期'));
        }

        // 2. 统一返回核心数据（简化业务层调用，可选）
        // 比如后端返回 {code:200, data: {...}, message:''}，直接返回data
        // if (data.code === BusinessCode.SUCCESS) {
        //     return data.data;
        // }
        // return data;
        return data;
    },
    function (error) {
        // 响应错误处理（分类提示，提升用户体验）
        console.error('【响应拦截器错误】', error);

        // 1. 取消请求的错误（无需提示用户）
        if (axios.isCancel(error)) {
            console.log('【请求已取消】', error.message);
            return Promise.reject(error);
        }

        // 2. 分类处理不同错误类型
        let errorMsg = '';
        const response = error.response;

        if (!response) {
            // 无响应：网络错误/超时
            errorMsg = error.message.includes('timeout')
                ? '请求超时，请检查网络后重试'
                : '网络异常，请检查网络连接';
        } else {
            // 有响应：HTTP状态码错误
            const status = response.status;
            switch (status) {
                case HttpStatus.UNAUTHORIZED:
                    errorMsg = '未授权，请先登录';
                    break;
                case HttpStatus.FORBIDDEN:
                    errorMsg = '权限不足，无法访问';
                    break;
                case HttpStatus.NOT_FOUND:
                    errorMsg = '请求的资源不存在';
                    break;
                case HttpStatus.INTERNAL_SERVER_ERROR:
                    errorMsg = '服务器内部错误，请稍后重试';
                    break;
                default:
                    errorMsg = `请求失败 [${status}]：${response.data?.message || '服务异常'}`;
            }
        }

        // 3. 全局错误提示（替换为你项目的提示组件）
        ElMessage.error(errorMsg);

        // 4. 抛出错误，让业务层可以自定义处理
        return Promise.reject(error);
    },
);

// 导出axios实例，供业务层调用
export default myAxios;
