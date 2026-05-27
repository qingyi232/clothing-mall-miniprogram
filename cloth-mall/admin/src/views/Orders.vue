<template>
  <el-card>
    <template #header>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span>订单管理</span>
        <el-input v-model="searchUser" placeholder="按用户名搜索" clearable style="width:200px" @clear="loadData" @keyup.enter="loadData" />
      </div>
    </template>
    <el-table :data="list" stripe v-loading="loading">
      <el-table-column prop="orderid" label="订单号" width="200" />
      <el-table-column prop="username" label="用户" width="100" />
      <el-table-column prop="goodname" label="商品" min-width="140" />
      <el-table-column prop="buynumber" label="数量" width="60" />
      <el-table-column label="金额" width="80"><template #default="{row}">¥{{ row.total }}</template></el-table-column>
      <el-table-column prop="address" label="收货地址" min-width="140" />
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{row}"><el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag></template>
      </el-table-column>
      <el-table-column label="操作" width="180">
        <template #default="{row}">
          <el-select v-model="row.status" size="small" style="width:100px" @change="updateStatus(row)">
            <el-option label="待付款" value="待付款" />
            <el-option label="已支付" value="已支付" />
            <el-option label="已发货" value="已发货" />
            <el-option label="已完成" value="已完成" />
            <el-option label="已取消" value="已取消" />
          </el-select>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination style="margin-top:16px;justify-content:end" :current-page="page" :page-size="pageSize" :total="total" layout="total, prev, pager, next" @current-change="p => { page = p; loadData() }" />
  </el-card>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import http from '../api/http'

const list = ref([]), loading = ref(false), page = ref(1), pageSize = ref(10), total = ref(0), searchUser = ref('')

onMounted(() => loadData())

async function loadData() {
  loading.value = true
  const res = await http.get('/orders/list', { params: { page: page.value, limit: pageSize.value, username: searchUser.value } })
  if (res.code === 200) { list.value = res.data.list; total.value = res.data.total }
  loading.value = false
}

function statusType(s) {
  const map = { '待付款': 'warning', '已支付': 'primary', '已发货': '', '已完成': 'success', '已取消': 'info' }
  return map[s] || ''
}

async function updateStatus(row) {
  const res = await http.put('/orders/status', { id: row.id, status: row.status })
  if (res.code === 200) ElMessage.success('状态已更新')
  else ElMessage.error(res.msg)
}
</script>
