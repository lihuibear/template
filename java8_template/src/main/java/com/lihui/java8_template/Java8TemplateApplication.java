package com.lihui.java8_template;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;
import org.springframework.context.annotation.EnableAspectJAutoProxy;
@SpringBootApplication(exclude = {DataSourceAutoConfiguration.class})

@EnableAspectJAutoProxy(exposeProxy = true)
//@SpringBootApplication
public class Java8TemplateApplication {

    public static void main(String[] args) {
        SpringApplication.run(Java8TemplateApplication.class, args);
    }

}
