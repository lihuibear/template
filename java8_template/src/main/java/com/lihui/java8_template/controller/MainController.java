package com.lihui.java8_template.controller;

import com.lihui.java8_template.exception.BaseResponse;
import com.lihui.java8_template.exception.BusinessException;
import com.lihui.java8_template.exception.ErrorCode;
import com.lihui.java8_template.exception.ResultUtils;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import static com.lihui.java8_template.exception.ErrorCode.NOT_LOGIN_ERROR;

@RestController
@RequestMapping("/")
public class MainController {

    /**
     * 健康检查
     */
    @GetMapping("/health")
    public BaseResponse<String> health() {
        return ResultUtils.success("ok");
    }
    /**
     * 错误检查
     */
    @GetMapping("/error")
    public BaseResponse<String> error() {
        throw new BusinessException(NOT_LOGIN_ERROR);
    }

    /**
     * 请求体
     *
     */
}