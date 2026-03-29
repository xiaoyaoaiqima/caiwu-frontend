<script setup>

import {ref} from "vue";
import {axiosInstance} from "./main.js";

const formData = ref({
  reportNum: '',
  assets: '',
  liabilities:'',
  income: '',
  profit: '',
  reportResult: '',
});

const submitForm = async () => {
  try {
    const response = await axiosInstance.post("/insert", formData.value);
    alert(response.data.message);
  } catch (error) {
    console.error(error);
    alert("网络问题 传输失败");
  }
};
</script>

<template>
  <nav  style="width: 100vw;position: fixed;top: 0;left:0;display: flex;justify-content:space-evenly;align-items: center;z-index: 99">
    <!--    <img src="http://picsum.photos/50" alt="logo" style="border-radius: 100%;">-->
    <div style="display: flex;justify-content: space-evenly;width: 30%">
      <button >
        <router-link to="/table">查看信息</router-link>
      </button>
      <button>
        <router-link to="/insert">插入信息</router-link>
      </button>
    </div>

  </nav>
  <div >
    <h2> 插入信息</h2>
    <form @submit.prevent="submitForm">
      <div class="form-row">
        <label for="reportNum">报告编码:</label>
        <input type="text" id="reportNum" v-model="formData.reportNum" required>
      </div>

      <div class="form-row">
        <label for="assets" >资产总额:</label>
        <input type="text" id="assets" v-model="formData.assets" required>
      </div>

      <div class="form-row">
        <label for="liabilities">负债总额:</label>
        <input type="text" id="liabilities" v-model="formData.liabilities">
      </div>

      <div class="form-row">
        <label for="income">收入总额:</label>
        <input type="text" id="income" v-model="formData.income" required>
      </div>

      <div class="form-row">
        <label for="income">利润总额:</label>
        <input type="text" id="income" v-model="formData.profit" required>
      </div>

      <div class="form-row">
        <label for="income">查验结果:</label>
        <textarea style="min-height: 5rem;min-width: 20rem; white-space: pre-wrap" id="income" v-model="formData.reportResult" required></textarea>
      </div>
<!--      <div class="form-row">-->
<!--        <label>类别:</label>-->
<!--        <input type="radio" id="category1" name="category" value="1" v-model="formData.number">-->
<!--        <label for="category1">食品</label>-->
<!--        <input type="radio" id="category2" name="category" value="2" v-model="formData.number">-->
<!--        <label for="category2">公共卫生</label>-->
<!--      </div>-->

<!--      <div class="form-row">-->
<!--        <label for="date">时间:</label>-->
<!--        <input type="date" id="date" v-model="formData.exam_date" required>-->
<!--      </div>-->

      <button type="submit">提交</button>
    </form>
  </div>

</template>

<style scoped>
/* Form layout and alignment */
form {
  display: flex;
  flex-direction: column;
  align-items: flex-start; /* Ensure all children align left */
  max-width: 600px; /* Set maximum width to prevent overly wide forms */
  margin: auto; /* Center the form horizontally */
  padding: 20px; /* Padding around the form for better aesthetics */
}

/* Style each form row for consistent spacing and alignment */
.form-row {
  display: flex;
  align-items: center; /* Vertical centering for items in the row */
  margin-bottom: 15px; /* Spacing between rows */
  width: 100%; /* Full width to ensure alignment consistency */
}

/* Label styling for clear readability */
.form-row label {
  margin-right: 10px; /* Space between label and input field */
  font-weight: bold; /* Bold labels for better visibility */
  min-width: 80px; /* Minimum width to avoid text wrapping */
}

/* Input and select field styling for consistent UI */
input[type="text"],
input[type="date"],
select,
input[type="radio"] { /* Include radio buttons in common styling */
  flex-grow: 1; /* Allow inputs to fill available space */
  padding: 5px; /* Padding inside inputs */
  border-radius: 5px; /* Rounded corners */
  border: 1px solid #ccc; /* Consistent border styling */
}

/* Styling for radio buttons and their labels */
input[type="radio"] + label {
  margin-left: 0; /* No left margin for label directly following a radio input */
  margin-right: 20px; /* Spacing between radio options */
}

/* Button styling for visual appeal and usability */
button[type="submit"] {
  width: 100%; /* Button width to fill container */
  padding: 10px; /* Button padding for comfort */
  margin-top: 10px; /* Space above the submit button */
  border: none;
  border-radius: 5px;
  background-color: #007bff;
  color: white;
  cursor: pointer;
}

/* Hover effect for button to indicate interactivity */
button[type="submit"]:hover {
  background-color: #0056b3;
}
</style>
