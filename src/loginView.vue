<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #fff;
  backdrop-filter: blur(5px);
}

form {
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  width: 350px;
}

.form-group {
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
}

label {
  margin-right: 8px;
}
input[type="text"],
input[type="password"] {
  flex: 1;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  width: 100%;
  padding: 10px;
  border: none;
  background-color: #007BFF;
  color: white;
  cursor: pointer;
  border-radius: 4px;
}

button:hover {
  background-color: #0056b3;
}
.bg{
  position: absolute;
  top: 0;
  left: 0;
  height: 100vh;
  width: 100vw;
  background-color: rgba(171, 161, 161, 0.5);
}
</style>


<template>
  <div class="bg">
    <div class="login-container">
      <form @submit.prevent="handleLogin">
        <h2>登录</h2>
        <div class="form-group" style="margin-right: 10px">
          <input type="text" placeholder="用户名" id="username" v-model="credentials.username" required >
        </div>
        <div class="form-group">
          <input type="password" placeholder="密码" id="password" v-model="credentials.password" required>
        </div>
        <div class="form-group">
          <button type="submit">登录</button>
        </div>
      </form>
    </div>
  </div>

</template>

<script setup>
import { ref } from 'vue';
import {axiosInstance, router} from "./main.js";
// 127.0.0.1:5001
const credentials = ref({
  username: '',
  password: ''
});

const handleLogin = async () => {
  console.log('Submitting:', credentials.value);
  try {
    const response = await axiosInstance.post('/login', credentials.value);
    console.log('Login successful:', response.data);

    // 存储JWT令牌，这里假设响应中的数据包含一个名为`access_token`的字段
    sessionStorage.setItem('token', response.data.access_token);

    // 可能需要更新UI或跳转页面
    await router.push('/table');
  } catch (error) {
    console.error('Login error:', error);
    // 处理登录失败情况，例如显示错误消息
    alert('登录失败，请检查您的用户名和密码！');
  }
};
</script>

