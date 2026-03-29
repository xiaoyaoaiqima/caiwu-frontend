<style scoped>
table {
  width: fit-content;
  border-collapse: collapse;
  margin: 20px 0;
  font-size: 0.9rem;
  color: #333;
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.1);
}

th, td {
  padding: 12px 15px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

th {
  background-color: #f8f8f8;
  color: #333;
}

tr:hover {
  background-color: #f1f1f1;
}

h1 {
  color: #333;
  text-align: center;
}

p {
  text-align: center;
  color: #666;
}

button {
  padding: 10px 20px;
  background-color: #5c67f2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  transition: background-color 0.3s;
}

button:hover {
  background-color: #4a54e1;
}

button:active {
  background-color: #3a40c6;
}

input[type="date"]:focus {
  outline: none;
  border-color: #4a54e1;
}

input[type="date"] {
  padding: 8px;
  margin-right: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 16px;
  color: #444;
}
router-link{
  color: #ffffff;
}
.tdBtn{
  margin-top: 2px;
  width: 5rem;
  padding: 5px 5px;
  font-size: 12px;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}


/* 为了适应移动设备，可以添加一些响应式设计 */
@media (max-width: 768px) {
  th, td {
    padding: 10px;
  }
}
</style>


<template>
  <nav  style="width: 100vw;position: fixed;top: 0;left:0;display: flex;justify-content:space-evenly;align-items: center;z-index: 99">
    <div style="display: flex;justify-content: space-evenly;width: 30%">
      <button >
        <router-link to="/table" style=" color: #ffffff;" >查看信息</router-link>
      </button>
      <button>
        <router-link to="/insert" style=" color: #ffffff;" >插入信息</router-link>
      </button>
    </div>

  </nav>
  <div style="position: absolute;top: 5%;width: 95%;left: 2.5%">
    <h1>信息表</h1>
    <div style=" display: flex;justify-content: center;margin-top: 20px;align-items: center">
      <h4 style="height: 22px;margin: 0 5px">起始日</h4>
      <input type="date" v-model="startDate"/>
      <h4 style="height: 22px;margin: 0 5px">终止日</h4>
      <input type="date" v-model="endDate"/>
      <button @click="fetchDataByTime">查询</button>
    </div>
  <div style="display: flex;justify-content: center;width: 100%">
    <table border="1">
      <thead>
      <tr>
        <th>序号</th>
        <th>报告编码</th>
        <th>资产总额</th>
        <th>负债总额</th>
        <th>收入总额</th>
        <th>利润总额</th>
        <th>查验结果</th>
        <th>创建时间</th>
        <th>修改时间</th>
        <th>操作</th>
      </tr>
      </thead>
      <tbody>
      <tr style="width: 600px; word-wrap: break-word;" v-for="(item, index) in reversedInfoData" :key="item.id">
        <td style="min-width: 2rem">{{ index+1 }}</td>
        <td style="min-width: 8rem">{{ item.reportNum }}</td>
        <td style="min-width: 2rem">{{ item.assets }}</td>
        <td style="min-width: 5rem">{{ item.liabilities }}</td>
        <td style="min-width: 6rem">{{ item.income }}</td>
        <td style="min-width: 6rem">{{ item.profit }}</td>
        <td style="max-width: 20rem; word-wrap: break-word;">{{ item.reportResult }}</td>
        <td style="min-width: 5rem">{{ item.create_time }}</td>
        <td style="min-width: 5rem">{{ item.update_time }}</td>
        <td style="display: flex;flex-direction: column;align-items: center;">
          <button class="tdBtn" @click="confirmDelete(item.reportNum)">删除</button>
          <button class="tdBtn" @click="downloadPic(item.img_url)">下载</button>
        </td>
      </tr>
      </tbody>
    </table>
  </div>
    <p v-if="infoData.length === 0">未找到信息。</p>
  </div>
</template>

<script setup>
import {computed, ref, onMounted} from 'vue';
import {axiosInstance} from "./main.js";

const infoData = ref([]);
const startDate = ref('');
const endDate = ref('');
const reversedInfoData = computed(() => {
  return [...infoData.value].reverse();
});
const fetchDataByTime = async () => {
  if (!startDate.value || !endDate.value) {
    alert('请选择完整的日期范围！');
    return;
  }
  try {
    const response = await axiosInstance.get(`/getInfoByTime`, {
      params: {
        start: startDate.value,
        end: endDate.value
      }
    });
    infoData.value = response.data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
};
const fetchData = async () => {
  try {
    const response = await axiosInstance.get('/getAll');
    infoData.value = response.data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
};
const downloadPic = async (img_url) => {
  // 创建一个<a>元素用于下载
  const link = document.createElement('a');
  link.href = img_url;
  link.download = "downloaded-image";  // 可以为下载的文件指定默认文件名
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
const confirmDelete = async (reportNum) => {
  if (confirm(`你确定想删除:  ${reportNum}`)) {
    try {
      const response = await axiosInstance.delete(`/delete/${reportNum}`);
      if (response.data.code === 0) {
        alert('Record deleted successfully');
        await fetchData();
      } else {
        alert('Failed to delete the record');
      }
    } catch (error) {
      console.error('Error deleting data:', error);
      alert('Error deleting the record');
    }
  }
};
onMounted(() => {
  fetchData();
});
</script>
