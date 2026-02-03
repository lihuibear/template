<script setup>


</script>

<template>
  <van-notice-bar
      left-icon="volume-o"
      background="#ECF9FF"
      color="#1989FA"
      text="富强 民主 文明 和谐 自由 平等 公正 法制 爱国 敬业 诚信 友善"
  />
  <div>
    <van-swipe class="my-swipe" :autoplay="3000" indicator-color="white">
      <van-swipe-item>1</van-swipe-item>
      <van-swipe-item>2</van-swipe-item>
      <van-swipe-item>3</van-swipe-item>
      <van-swipe-item>4</van-swipe-item>
    </van-swipe>
  </div>

  <div>
    <van-empty description="描述文字"/>
  </div>
</template>

<style scoped>
.my-swipe .van-swipe-item {
  color: #fff;
  font-size: 20px;
  line-height: 150px;
  text-align: center;
  background-color: #39a9ed;
}
</style>
