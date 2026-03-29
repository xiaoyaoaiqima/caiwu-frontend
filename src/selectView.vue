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

function handleClick(){
  alert("网络繁忙")
}
</script>
<!--测试地址-->
<!--http://localhost:5173/infoView?token=Z0FBQUFBQm1LeDgtcmJKamV0d1pkbzZQYmNVSXZsVVluTWpTOVFXemw0cWdXRlMwZi1fZEJycTZpUmluZXhLWWg3dmswY1p4M3U5Q1RrMVJCZ21QaWhJX0hJOEtSY1V6UnpXcVFUWlNKZUZFV2RZTnMteVNVUXFkSUtRR0V2SkRDRUF0WnEwY1B2ZHE=-->
<template>
  <div>
    <div style="position: absolute;top: 0;left: 0;width: 100%;min-height: 1000px;overflow: hidden">
      <img src="./assets/bg.png" alt="" style="scale: 4">
    </div>
    <!--    快速查验-->
    <div class="container container1" style="">
      <!--      padding层-->
      <div class="box">
        <div class="card">
          <div class="title">
            <span> <img src="./assets/searchIcon.png"></span> 快速查验
          </div>
          <p>
            输入报告编码可查验“被审计单位名称、出具审计报告事务所名称、审计报告出具日期以及
            签字注师“信息。
          </p>
          <div class="lead">
            报告编码查验
          </div>
        </div>
        <div style="display: flex;margin-top: 5px;margin-bottom: 25px;">
          <input style="width: 12rem;margin-left: 12px;margin-right: 12px;padding: 5px" placeholder="请输入报告编码">
          <button class="ChaYanbtn" style="flex: 1" @click="handleClick()">查验</button>
        </div>
        <hr>
        <div style="margin-top: 25px">
          <img src="./assets/searchBig.png" style="margin-bottom: 5px;">
          <div class="lead">暂无查询结果</div>
        </div>
      </div>

    </div>
    <!--    深度查验-->
    <div class="container container2" style="">
      <!--      padding层-->
      <div class="box">
        <div class="card">
          <div class="title" style="margin-bottom: 20px">
            <span> <img src="./assets/deepIcon.png"></span> 深度查验
          </div>
          <div class="lead">
            <span style="font-weight: bolder">方式一：</span>
            上传审计报告查验
          </div>
          <p style="margin-bottom: 5px">
            上传审计报告除"快捷查验"结果信息外，还可比对上传审计报告与报备报告的一致性
          </p>
          <p style="color: #ff0000;margin-bottom: 1px">
            警告：本系统严禁上传、处理、传输涉密信息！
          </p>

        </div>
        <div style="display: flex;margin-top: 5px;margin-bottom: 25px;">
          <button id="deepinput" style=" ">
            <img src="./assets/uploadIcon.png" style="margin-top: 5px;">上传审计报告
          </button>
          <button class="ChaYanbtn" style="flex: 1" @click="handleClick()">查验</button>
        </div>
        <div class="lead" style="text-align: left">
          <span style="font-weight: bolder">方式二：</span>
          报告编码和财务报表关键指标查验
        </div>
        <p style="margin-bottom: 5px;text-align: left">
          输入报告编码和关键指标除"快捷查验"结果信息外，还可比对输入的关键指标与报备指标的一致性。
        </p>

        <div style="display: flex">
          <span style="color: red">*</span> 报告编码
          <input class="secInput" type="text" placeholder="请输入报告编码">
        </div>
        <div style="display: flex">
          <span style="color: red">*</span> 资产总额
          <input class="secInput" type="text">  <span style="color: #bbb">元</span>
        </div>

        <div style="display: flex">
          <span style="color: red">*</span> 负债总额
          <input class="secInput" type="text"> <span style="color: #bbb">元</span>
        </div>
        <div style="display: flex">
          <span style="color: red">*</span> 收入总额
          <input class="secInput" type="text"> <span style="color: #bbb">元</span>
        </div>
        <div style="display: flex">
          <span style="color: red">*</span> 利润总额
          <input class="secInput" type="text"> <span style="color: #bbb">元</span>
        </div>

        <hr>
        <div style="margin-top: 25px">
          <img src="./assets/searchBig.png" style="margin-bottom: 5px;">
          <div class="lead">暂无查询结果</div>
        </div>
      </div>

    </div>
  </div>

</template>

<style scoped>
.secInput {
  margin-left: 5px;
  line-height: 1.5rem;
  width: 12rem;
  margin-bottom: 0.2rem;
  margin-top: 0.2rem;
  margin-right: 0.8rem;
}

input::placeholder {
  padding: 0.5rem;
  font-size: 16px;
  color: #1a1a1a;
}

#deepinput {
  border-style: dashed;
  border-color: #bbb;
  width: 13rem;
  margin-top: 5px;
  margin-left: 12px;
  margin-right: 12px;
  height: 45px;
  padding:5px;
  font-size: 14px;
  font-weight: bolder;
  border-radius: 4px;
  color: #333;
  background-color: #fff;
}

.container .title {
  font-weight: 700;
  font-size: 16px;
  line-height: 22px;
  color: #25408f;
  margin-left: 10px;
  margin-right: 16px;
  font-family: PingFangSC-Semibold, 阿里巴巴普惠体, 微软雅黑, serif;
}

.container .ChaYanbtn {
  padding-right: 0.5rem;
  line-height: 1.499;
  position: relative;
  display: inline-block;
  font-weight: 200;
  word-spacing: 0.5rem;
  letter-spacing: 0.5rem;
  white-space: nowrap;
  text-align: center;
  color: #ffffff;
  background: #415b9c;
}

.container p {
  font-size: 12px;
  max-width: 19rem;
  font-family: PingFangSC-Regular, 阿里巴巴普惠体, 微软雅黑, serif;
  color: #666;
  margin: 6px -45px 20px 5px;
  white-space: pre-wrap;
}

.container .lead {
  color: #333;
  font-size: 14px;
  font-weight: bold;
  font-variant: tabular-nums;
  line-height: 1.5;
  font-feature-settings: "tnum";
  margin-left: 5px;
}

.container1 {
  position: relative;
  top: 5%;
  left: 50%;
  transform: translateX(-50%);
}

.container2 {
  position: relative;
  top: calc(5% + 330px); /* Adjust 100% to the height of container1 if known, else estimate or dynamically calculate */
  left: 50%;
  transform: translateX(-50%);
}


.container {
  display: flex;
  height: fit-content;
  width: 90%;
  flex-direction: column;
  justify-content: start;
  align-items: start;
  position: absolute;

  font-family: -apple-system-font, Helvetica Neue, PingFang SC, Hiragino Sans GB, Microsoft YaHei, sans-serif;
  background: #ffffff;
  border-radius: 8px;
}

.box {
  padding: 15px;

}

.card {
  display: flex;
  flex-direction: column;
  align-items: start;
  padding: 0;
  text-align: left;
}
</style>
