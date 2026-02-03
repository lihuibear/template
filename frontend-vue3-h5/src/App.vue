<script setup>
import { useRoute } from "vue-router";
import BasicLayout from "@/layouts/BasicLayout.vue";
import { computed } from "vue";

// 获取当前路由对象
const route = useRoute();

// 计算属性：判断是否隐藏 BasicLayout
const showLayout = computed(() => !route.meta?.hideLayout);
</script>

<template>
  <div id="app">
    <BasicLayout v-if="showLayout">
      <router-view />
    </BasicLayout>
    <router-view v-else />
  </div>
</template>
