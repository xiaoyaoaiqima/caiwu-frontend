<script setup>
import {onMounted, ref} from "vue";
import {useRoute} from "vue-router";
import {axiosInstance} from "./main.js";

const route = useRoute();

var reportResult = ref('');
const token = ref('');
onMounted(async () => {
  token.value = route.query.token;
  await axiosInstance.get("/get", {
    params: {token: token.value},
  }).then((response) => {
    console.log(response.data.reportResult)
    reportResult.value = response.data.reportResult;
  }).catch((e) => {
    console.log(e);
  });
})
</script>
<!--测试地址-->
<!--http://localhost:5173/infoView?token=Z0FBQUFBQm1LeDgtcmJKamV0d1pkbzZQYmNVSXZsVVluTWpTOVFXemw0cWdXRlMwZi1fZEJycTZpUmluZXhLWWg3dmswY1p4M3U5Q1RrMVJCZ21QaWhJX0hJOEtSY1V6UnpXcVFUWlNKZUZFV2RZTnMteVNVUXFkSUtRR0V2SkRDRUF0WnEwY1B2ZHE=-->
<template>
  <div style="background-image: url('./assets/bg.png');padding: 2px;background-clip: border-box;">
    <div style="position: absolute;top: 0;left: 0;width: 100%;height: 120vh;overflow: hidden">
      <img src="./assets/bg.png" alt="" style="scale: 3">
    </div>
    <div class="container" style="">
      <!-- 将 img 和标题放置在 .container 内 -->

      <!-- .card 卡片 -->
      <div class="card">
        <h2 class="title1" style="font-size: 18px;margin-bottom: 0;
    color: #25408f;">
          查验结果</h2>
        <p style="max-width: 18rem;text-indent: 2rem">{{ reportResult }}</p>
        <button style="border:1px solid #1a1a1a;background: #ffffff;border-radius: 2px;width: 20rem">
          <router-link to="/selectView" style="color: #1a1a1a">更多查验</router-link> </button>
      </div>

    </div>
  </div>

</template>

<style scoped>
@media (max-width: 768px) {
  .container {
    width: 500px;
  }
}

@media (min-width: 912px) {
  .container {
    width: 35%;
  }
}
.card p{
  min-height: 30px;
  font-size: 14px;
  font-weight: 400;
  color: #3d3d3d;
  line-height: 30px;
  margin: 0;
}
.container {
  display: flex;
  height: 95%;
  width: 90%;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: absolute;
  top: 60%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-family: -apple-system-font, Helvetica Neue, PingFang SC, Hiragino Sans GB, Microsoft YaHei, sans-serif;
  background: #ffffff;
}

.card {
  text-align: left;
  border-radius: 2%;
  padding-top: 5px;
  padding-bottom:52vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

}
</style>
