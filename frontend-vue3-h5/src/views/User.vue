<script setup>
import {ref} from "vue";

const username = ref('');
const password = ref('');
</script>

<template>
  <div class="image-container">
    <van-image
        round
        width="10rem"
        height="10rem"
        position="center"
        src="https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg"
    />
  </div>
  <van-form>
    <van-cell-group inset>
      <van-field
          v-model="username"
          name="username"
          label="用户名"
          placeholder="用户名"
          :rules="[{ required: true, message: '请填写用户名' }]"
      />
      <van-field
          v-model="password"
          type="password"
          name="password"
          label="密码"
          placeholder="密码"
          :rules="[{ required: true, message: '请填写密码' }]"
      />
    </van-cell-group>
  </van-form>
</template>

<style scoped>
/* 顶部水平居中的核心样式 */
.image-container {
  width: 100%;
  display: flex;
  justify-content: center;
  padding-top: 1rem;
}
</style>
