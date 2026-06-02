<template>
  <div class="dashboard">
    <el-row :gutter="20">
      <el-col :span="6" v-for="item in cardData" :key="item.title">
        <el-card class="card-item">
          <div class="card-content">
            <div class="card-left">
              <div class="card-title">{{ item.title }}</div>
              <div class="card-value">{{ item.value }}</div>
            </div>
            <div class="card-icon" :style="{ background: item.color }">
              <el-icon :size="30"><component :is="item.icon" /></el-icon>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-card class="chart-card">
      <div class="chart-title">欢迎使用 Vue3 Admin 后台管理系统</div>
      <div class="chart-content">
        <p>技术栈：</p>
        <ul>
          <li>Vue 3 + TypeScript</li>
          <li>Vite 构建工具</li>
          <li>Vue Router 路由管理</li>
          <li>Pinia 状态管理</li>
          <li>Axios 网络请求</li>
          <li>Element Plus UI组件库</li>
        </ul>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const cardData = ref([
  {
    title: '用户总数',
    value: '1,234',
    icon: 'User',
    color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  {
    title: '订单总数',
    value: '5,678',
    icon: 'ShoppingCart',
    color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },
  {
    title: '销售额',
    value: '¥89,012',
    icon: 'TrendCharts',
    color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  },
  {
    title: '访问量',
    value: '34,567',
    icon: 'View',
    color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
  }
])
</script>

<style scoped>
.dashboard {
  padding: 20px;
}

.card-item {
  margin-bottom: 20px;
}

.card-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-left {
  flex: 1;
}

.card-title {
  font-size: 14px;
  color: #999;
  margin-bottom: 10px;
}

.card-value {
  font-size: 28px;
  font-weight: bold;
  color: #333;
}

.card-icon {
  width: 60px;
  height: 60px;
  border-radius: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #fff;
}

.chart-card {
  margin-top: 20px;
}

.chart-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 20px;
}

.chart-content {
  line-height: 2;
}

.chart-content ul {
  padding-left: 20px;
}
</style>
