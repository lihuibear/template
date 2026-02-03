<template>

  <van-nav-bar
      :title="title"

      @click-right="onClickRight"
  >
    <template #left>
      <van-icon name="fire" size="18"/>
    </template>
    <template #right>
      <van-icon name="search" size="18"/>
    </template>
  </van-nav-bar>

  <div id="content">
    <router-view/>
  </div>
  <van-tabbar route>
    <van-tabbar-item to="/" icon="home-o" name="index">主页</van-tabbar-item>
    <van-tabbar-item to="/activity" icon="search" name="activity">活动</van-tabbar-item>
    <van-tabbar-item to="/user" icon="friends-o" name="user">我的</van-tabbar-item>
  </van-tabbar>
</template>

<script setup lang="ts">
import {useRouter} from "vue-router";
import {ref} from "vue";
import routes from "../router/index";

const router = useRouter();
const DEFAULT_TITLE = "默认标题";
const title = ref(DEFAULT_TITLE);

// 合并路由守卫逻辑
router.beforeEach((to, from, next) => {
  // 动态设置页面标题
  const route = routes.find((route) => route.path === to.path);
  title.value = route?.meta?.title ?? DEFAULT_TITLE;

  // 权限控制逻辑
  const token = localStorage.getItem("token");
  // if (to.name !== "Login" && !token) {
  //   next({name: "Login"});
  //   return;
  // }
  // if (to.name === "Login" && token) {
  //   next({name: "Home"});
  //   return;
  // }

  // 正常跳转
  next();
});

const onClickLeft = () => {
  router.back();
};

const onClickRight = () => {
  router.push("/search");
};
</script>


<style scoped>
#content {
  padding-bottom: 50px;
}
</style>
