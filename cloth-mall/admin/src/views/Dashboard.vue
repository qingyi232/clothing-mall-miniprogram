<template>
  <div>
    <el-row :gutter="20">
      <el-col :span="6"><el-card shadow="hover"><el-statistic title="用户总数" :value="stats.users"><template #prefix><el-icon><User /></el-icon></template></el-statistic></el-card></el-col>
      <el-col :span="6"><el-card shadow="hover"><el-statistic title="商品总数" :value="stats.goods"><template #prefix><el-icon><Goods /></el-icon></template></el-statistic></el-card></el-col>
      <el-col :span="6"><el-card shadow="hover"><el-statistic title="订单总数" :value="stats.orders"><template #prefix><el-icon><Document /></el-icon></template></el-statistic></el-card></el-col>
      <el-col :span="6"><el-card shadow="hover"><el-statistic title="资讯总数" :value="stats.news"><template #prefix><el-icon><Notification /></el-icon></template></el-statistic></el-card></el-col>
    </el-row>
    <el-row :gutter="20" style="margin-top:20px">
      <el-col :span="6"><el-card shadow="hover"><el-statistic title="评价总数" :value="stats.discuss"><template #prefix><el-icon><ChatLineSquare /></el-icon></template></el-statistic></el-card></el-col>
    </el-row>
    <el-card style="margin-top:20px" header="最新订单">
      <el-table :data="recentOrders" stripe>
        <el-table-column prop="orderid" label="订单号" width="200" />
        <el-table-column prop="goodname" label="商品" />
        <el-table-column prop="total" label="金额" width="100"><template #default="{row}">¥{{ row.total }}</template></el-table-column>
        <el-table-column prop="status" label="状态" width="100"><template #default="{row}"><el-tag :type="row.status === '已支付' ? 'success' : row.status === '待付款' ? 'warning' : 'info'" size="small">{{ row.status }}</el-tag></template></el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import http from '../api/http'

const stats = ref({ users: 0, goods: 0, orders: 0, news: 0, discuss: 0 })
const recentOrders = ref([])

onMounted(async () => {
  const [u, g, o, n, d] = await Promise.all([
    http.get('/users/list', { params: { page: 1, limit: 1 } }),
    http.get('/goods/list', { params: { page: 1, limit: 1, onshelves: '' } }),
    http.get('/orders/list', { params: { page: 1, limit: 5 } }),
    http.get('/news/list', { params: { page: 1, limit: 1 } }),
    http.get('/discuss/all', { params: { page: 1, limit: 1 } })
  ])
  stats.value = { users: u.data?.total || 0, goods: g.data?.total || 0, orders: o.data?.total || 0, news: n.data?.total || 0, discuss: d.data?.total || 0 }
  recentOrders.value = o.data?.list || []
})
</script>
