<template>
  <el-card>
    <template #header>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span>评价管理</span>
      </div>
    </template>
    <el-table :data="list" stripe v-loading="loading">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="nickname" label="用户" width="100" />
      <el-table-column prop="content" label="评论内容" min-width="200" />
      <el-table-column prop="rating" label="评分" width="80"><template #default="{row}">{{ row.rating }}/5</template></el-table-column>
      <el-table-column label="商品" width="60"><template #default="{row}">{{ row.refid }}</template></el-table-column>
      <el-table-column label="操作" width="80">
        <template #default="{row}"><el-button type="danger" text size="small" @click="handleDelete(row.id)">删除</el-button></template>
      </el-table-column>
    </el-table>
    <el-pagination style="margin-top:16px;justify-content:end" :current-page="page" :page-size="pageSize" :total="total" layout="total, prev, pager, next" @current-change="p => { page = p; loadData() }" />
  </el-card>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import http from '../api/http'

const list = ref([]), loading = ref(false), page = ref(1), pageSize = ref(10), total = ref(0)

onMounted(() => loadData())

async function loadData() {
  loading.value = true
  const res = await http.get('/discuss/all', { params: { page: page.value, limit: pageSize.value } })
  if (res.code === 200) { list.value = res.data.list; total.value = res.data.total }
  loading.value = false
}

function handleDelete(id) {
  ElMessageBox.confirm('确定删除该评论？', '提示', { type: 'warning' }).then(async () => {
    await http.delete('/discuss/delete/' + id); ElMessage.success('已删除'); loadData()
  }).catch(() => {})
}
</script>
