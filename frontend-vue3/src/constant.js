/**
 * 状态码常量管理
 * 统一维护前端常用状态码，避免硬编码，提升代码可维护性
 */

// ======================== 1. HTTP 标准状态码（RFC 规范） ========================
export const HttpStatus = {
    // 成功类 (2xx)
    OK: 200, // 请求成功
    CREATED: 201, // 资源创建成功
    NO_CONTENT: 204, // 请求成功但无返回内容

    // 重定向类 (3xx)
    MOVED_PERMANENTLY: 301, // 永久重定向
    FOUND: 302, // 临时重定向
    NOT_MODIFIED: 304, // 资源未修改（缓存）

    // 客户端错误类 (4xx)
    BAD_REQUEST: 400, // 请求参数错误
    UNAUTHORIZED: 401, // 未授权（Token过期/无效）
    FORBIDDEN: 403, // 禁止访问（权限不足）
    NOT_FOUND: 404, // 资源不存在
    METHOD_NOT_ALLOWED: 405, // 请求方法不允许
    REQUEST_TIMEOUT: 408, // 请求超时
    CONFLICT: 409, // 资源冲突（如重复提交）
    TOO_MANY_REQUESTS: 429, // 请求过于频繁（限流）

    // 服务端错误类 (5xx)
    INTERNAL_SERVER_ERROR: 500, // 服务器内部错误
    BAD_GATEWAY: 502, // 网关错误
    SERVICE_UNAVAILABLE: 503, // 服务不可用
    GATEWAY_TIMEOUT: 504, // 网关超时
}

// ======================== 2. 前端业务自定义状态码（通用模板） ========================
export const BusinessCode = {
    // 通用成功/失败
    SUCCESS: 200, // 业务请求成功（最常用）
    FAIL: 500, // 业务处理失败

    // 认证相关
    TOKEN_INVALID: 401, // Token无效/过期 未登录
    TOKEN_EXPIRED: 40101, // Token过期
    TOKEN_MISSING: 40102, // 缺少Token
    PERMISSION_DENIED: 403, // 权限不足

    // 业务逻辑相关
    PARAM_ERROR: 400, // 参数错误
    DATA_NOT_FOUND: 404, // 数据不存在
    DATA_DUPLICATE: 409, // 数据重复
    OPERATE_FAILED: 50001, // 操作失败
    SYSTEM_BUSY: 50002, // 系统繁忙

    // 登录/注册相关（细分）
    LOGIN_FAILED: 40103, // 登录失败（账号密码错误）
    REGISTER_FAILED: 40001, // 注册失败
    ACCOUNT_LOCKED: 40104, // 账号被锁定
}


// ======================== 4. 使用示例 ========================
// 场景1：响应拦截器中判断状态码
// if (response.status === HttpStatus.OK && response.data.code === BusinessCode.SUCCESS) {
//   // 处理成功逻辑
// } else if (response.data.code === BusinessCode.TOKEN_INVALID) {
//   // 处理Token过期逻辑
// }

// 场景2：前端页面标记请求状态
// const [status, setStatus] = useState(OperationStatus.INIT)
// const fetchData = async () => {
//   setStatus(OperationStatus.LOADING)
//   try {
//     await api.get('/data')
//     setStatus(OperationStatus.SUCCESS)
//   } catch (e) {
//     setStatus(OperationStatus.FAIL)
//   }
// }
