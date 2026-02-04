# Java 8 + Spring Boot 后端模板

这是一个基于 Java 8 和 Spring Boot 的现代化后端项目模板，集成了常用的开发工具和最佳实践，帮助您快速启动新项目。

## ✨ 特性

- **Java 8** - 使用 Lambda 表达式和 Stream API 提升开发效率
- **Spring Boot 2.6.13** - 快速构建企业级应用
- **MyBatis** - 简单易用的持久层框架
- **Knife4j** - 基于 Swagger 的增强版接口文档工具
- **Hutool** - 功能强大的 Java 工具库
- **多环境配置** - 支持开发、测试、生产环境切换
- **统一异常处理** - 全局异常捕获与响应封装
- **CORS 配置** - 支持跨域请求

## 📋 技术栈

| 技术              | 版本     | 说明         |
|-----------------|--------|------------|
| Java            | 1.8    | 核心语言       |
| Spring Boot     | 2.6.13 | 核心框架       |
| MyBatis         | 2.2.2  | 持久层框架      |
| Knife4j         | 4.4.0  | 接口文档工具     |
| Hutool          | 5.8.26 | Java 工具库   |
| Lombok          | -      | 简化 Java 代码 |
| MySQL Connector | -      | 数据库驱动      |

## 🚀 快速开始

### 安装依赖

```
bash
mvn clean install
```

### 开发环境运行

```
bash
mvn spring-boot:run -P dev
```

### 测试环境运行

```
bash
mvn spring-boot:run -P test
```

### 生产环境运行

```
bash
mvn spring-boot:run -P prod
```

### 打包部署

```
bash
mvn clean package
```

## 🏗️ 项目结构

```

src/
├── main/
│   ├── java/com/lihui/java8_template/
│   │   ├── config/             # 配置类
│   │   ├── controller/         # 控制器层
│   │   ├── exception/          # 异常处理相关
│   │   └── Java8TemplateApplication.java  # 启动类
│   └── resources/
│       ├── application.yml     # 主配置文件
│       ├── application-dev.yml # 开发环境配置
│       ├── application-test.yml# 测试环境配置
│       ├── application-prod.yml# 生产环境配置
│       └── static/             # 静态资源
└── test/                       # 单元测试
```

## 🔧 配置说明

### 多环境配置

项目支持三种环境配置：

- application-dev.yml- 开发环境
- application-test.yml- 测试环境
- application-prod.yml - 生产环境

通过 `-P` 参数指定激活的环境，例如：

```
bash
mvn spring-boot:run -P dev
```

### 数据库配置

在对应环境的配置文件中修改数据库连接信息：

```
yaml
spring:
datasource:
url: jdbc:mysql://localhost:3306/demo_dev
username: dev_user
password: dev_password
```

### Knife4j 接口文档

启动项目后访问以下地址查看接口文档：

```

http://localhost:8082/doc.html
```

## 📁 主要功能模块

### 1. 统一响应封装

```
java
// com.lihui.java8_template.exception.BaseResponse
@Data
public class BaseResponse<T> implements Serializable {
private int code;
private T data;
private String message;
}
```

### 2. 全局异常处理

```
java
// com.lihui.java8_template.exception.GlobalExceptionHandler
@RestControllerAdvice
@Slf4j
public class GlobalExceptionHandler {
@ExceptionHandler(BusinessException.class)
public BaseResponse<?> businessExceptionHandler(BusinessException e) {
return ResultUtils.error(e.getCode(), e.getMessage());
}
}
```

### 3. CORS 跨域配置

```
java
// com.lihui.java8_template.config.CorsConfig
@Configuration
public class CorsConfig implements WebMvcConfigurer {
@Override
public void addCorsMappings(CorsRegistry registry) {
registry.addMapping("/**")
.allowedOriginPatterns("*")
.allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS");
}
}
```

## 🛠️ 开发规范

- 使用 Lombok 简化实体类代码
-

异常统一使用 [BusinessException](\src\main\java\com\lihui\java8_template\exception\BusinessException.java#L4-L27)
抛出

-

接口返回值统一使用 [BaseResponse](\src\main\java\com\lihui\java8_template\exception\BaseResponse.java#L10-L32)
封装

- 数据库操作使用 MyBatis 注解或 XML 映射

## 🚀 部署

打包后的 JAR 文件位于 `target/` 目录下，可通过以下命令运行：

```
bash
java -jar target/java8_template-0.0.1-SNAPSHOT.jar --spring.profiles.active=prod
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个模板！


