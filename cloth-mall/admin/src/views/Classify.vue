<template>
  <el-card>
    <template #header>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span>分类管理</span>
        <el-button type="primary" @click="showAdd = true">添加分类</el-button>
      </div>
    </template>
    <el-table :data="list" stripe>
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="typename" label="分类名称" />
      <el-table-column label="操作" width="200">
        <template #default="{row}">
          <el-button type="primary" text size="small" @click="openEdit(row)">编辑</el-button>
          <el-button type="danger" text size="small" @click="handleDelete(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="showAdd" title="添加分类" width="400px">
      <el-input v-model="newType" placeholder="请输入分类名称" />
      <template #footer><el-button @click="showAdd = false">取消</el-button><el-button type="primary" @click="doAdd">确定</el-button></template>
    </el-dialog>

    <el-dialog v-model="showEditDialog" title="编辑分类" width="400px">
      <el-input v-model="editType" placeholder="请输入分类名称" />
      <template #footer><el-button @click="showEditDialog = false">取消</el-button><el-button type="primary" @click="doEdit">保存</el-button></template>
    </el-dialog>
  </el-card>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import http from '../api/http'

const list = ref([]), showAdd = ref(false), newType = ref('')
const showEditDialog = ref(false), editType = ref(''), editId = ref(0)

onMounted(() => loadData())

async function loadData() {
  const res = await http.get('/classify/list')
  if (res.code === 200) list.value = res.data
}

async function doAdd() {
  if (!newType.value) return ElMessage.warning('请输入分类名称')
  await http.post('/classify/add', { typename: newType.value })
  ElMessage.success('添加成功'); showAdd.value = false; newType.value = ''; loadData()
}

function openEdit(row) {
  editId.value = row.id
  editType.value = row.typename
  showEditDialog.value = true
}

async function doEdit() {
  if (!editType.value) return ElMessage.warning('请输入分类名称')
  await http.put('/classify/update', { id: editId.value, typename: editType.value })
  ElMessage.success('修改成功'); showEditDialog.value = false; loadData()
}

function handleDelete(id) {
  ElMessageBox.confirm('确定删除？', '提示', { type: 'warning' }).then(async () => {
    await http.delete('/classify/delete/' + id); ElMessage.success('已删除'); loadData()
  }).catch(() => {})
}
</script>
