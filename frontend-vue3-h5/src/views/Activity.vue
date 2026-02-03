<script setup>
import { ref } from "vue";

// 初始弹幕列表
const defaultList = [
  { id: 100, text: '轻量' },
  { id: 101, text: '可定制的' },
  { id: 102, text: '移动端' },
  { id: 103, text: 'Vue' },
  { id: 104, text: '组件库' },
  { id: 105, text: 'VantUI' },
  { id: 106, text: '666' },
];

// 响应式弹幕列表（用于渲染）
const list = ref([...defaultList]);
// 记录最新的ID，避免重复
let latestId = 106;

// 新增弹幕的核心方法
const addBarrage = () => {
  // 生成随机文本（你可以替换成输入框的内容）
  const randomText = ['冲！', '太好用了', '6666', 'Vue3yyds', 'Vant真棒'][Math.floor(Math.random() * 5)];
  // 自增ID
  latestId++;
  // 向列表末尾添加新弹幕
  list.value.push({
    id: latestId, // 唯一ID（Vant弹幕组件需要）
    text: randomText // 弹幕文本
  });
};
</script>

<template>
  <!-- 按钮组 -->
  <van-button type="primary">主要按钮</van-button>
  <van-button type="success">成功按钮</van-button>
  <van-button type="default">默认按钮</van-button>
  <van-button type="danger">危险按钮</van-button>
  <van-button type="warning">警告按钮</van-button>

  <!-- 带轮播的按钮 -->
  <van-button type="danger" round>
    <van-swipe
        vertical
        class="notice-swipe"
        :autoplay="2000"
        :touchable="false"
        :show-indicators="false"
    >
      <van-swipe-item>做任务</van-swipe-item>
      <van-swipe-item>抽大奖</van-swipe-item>
    </van-swipe>
  </van-button>

  <!-- 弹幕容器 -->
  <div class="barrage-container">
    <van-barrage v-model="list">
      <div class="video" style="width: 100%; height: 150px; background: #f5f5f5;"></div>
    </van-barrage>
    <van-space style="margin-top: 10px">
      <!-- 绑定点击事件到addBarrage方法 -->
      <van-button @click="addBarrage" type="primary" size="small"> 发送弹幕</van-button>
    </van-space>
  </div>
</template>

<style scoped>
.notice-swipe {
  height: 40px;
  line-height: 40px;
}

.barrage-container {
  margin-top: 10px;
}

.video {
  /* 给容器加背景色，方便看到弹幕区域 */
  background-color: #f8f8f8;
}
</style>
