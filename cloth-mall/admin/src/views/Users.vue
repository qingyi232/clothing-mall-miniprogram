<template>
  <el-card>
    <template #header>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span>用户管理</span>
        <div style="display:flex;gap:12px">
          <el-input v-model="keyword" placeholder="搜索用户名" clearable style="width:200px" @clear="loadData" @keyup.enter="loadData" />
          <el-button type="primary" @click="showAdd = true">添加用户</el-button>
        </div>
      </div>
    </template>
    <el-table :data="list" stripe v-loading="loading">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="username" label="用户名" />
      <el-table-column prop="nickname" label="昵称" />
      <el-table-column prop="phone" label="手机号" />
      <el-table-column prop="role" label="角色" width="100"><template #default="{row}"><el-tag :type="row.role === '管理员' ? 'danger' : ''" size="small">{{ row.role }}</el-tag></template></el-table-column>
      <el-table-column prop="money" label="余额" width="80" />
      <el-table-column label="操作" width="160">
        <template #default="{row}">
          <el-button type="primary" text size="small" @click="openEdit(row)">编辑</el-button>
          <el-button type="danger" text size="small" @click="handleDelete(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination style="margin-top:16px;justify-content:end" :current-page="page" :page-size="pageSize" :total="total" layout="total, prev, pager, next" @current-change="p => { page = p; loadData() }" />

    <el-dialog v-model="showAdd" title="添加用户" width="500px">
      <el-form :model="addForm" label-width="80px">
        <el-form-item label="用户名"><el-input v-model="addForm.username" /></el-form-item>
        <el-form-item label="密码"><el-input v-model="addForm.password" type="password" /></el-form-item>
        <el-form-item label="昵称"><el-input v-model="addForm.nickname" /></el-form-item>
        <el-form-item label="手机号"><el-input v-model="addForm.phone" /></el-form-item>
        <el-form-item label="角色"><el-select v-model="addForm.role"><el-option label="普通用户" value="普通用户" /><el-option label="管理员" value="管理员" /></el-select></el-form-item>
      </el-form>
      <template #footer><el-button @click="showAdd = false">取消</el-button><el-button type="primary" @click="doAdd">确定</el-button></template>
    </el-dialog>

    <el-dialog v-model="showEdit" title="编辑用户" width="500px">
      <el-form :model="editForm" label-width="80px">
        <el-form-item label="昵称"><el-input v-model="editForm.nickname" /></el-form-item>
        <el-form-item label="手机号"><el-input v-model="editForm.phone" /></el-form-item>
        <el-form-item label="邮箱"><el-input v-model="editForm.email" /></el-form-item>
        <el-form-item label="性别"><el-input v-model="editForm.sex" placeholder="男/女" /></el-form-item>
      </el-form>
      <template #footer><el-button @click="showEdit = false">取消</el-button><el-button type="primary" @click="doEdit">保存</el-button></template>
    </el-dialog>
  </el-card>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import http from '../api/http'

const list = ref([]), loading = ref(false), page = ref(1), pageSize = ref(10), total = ref(0), keyword = ref('')
const showAdd = ref(false)
const addForm = reactive({ username: '', password: '', nickname: '', phone: '', role: '普通用户' })
const showEdit = ref(false)
const editForm = reactive({ id: 0, nickname: '', phone: '', email: '', sex: '' })

onMounted(() => loadData())

async function loadData() {
  loading.value = true
  const res = await http.get('/users/list', { params: { page: page.value, limit: pageSize.value, username: keyword.value } })
  if (res.code === 200) { list.value = res.data.list; total.value = res.data.total }
  loading.value = false
}

async function doAdd() {
  if (!addForm.username || !addForm.password) return ElMessage.warning('请填写必要信息')
  const res = await http.post('/users/add', addForm)
  if (res.code === 200) { ElMessage.success('添加成功'); showAdd.value = false; loadData() } else { ElMessage.error(res.msg) }
}

function openEdit(row) {
  Object.assign(editForm, { id: row.id, nickname: row.nickname || '', phone: row.phone || '', email: row.email || '', sex: row.sex || '' })
  showEdit.value = true
}

async function doEdit() {
  const res = await http.put('/users/update', editForm)
  if (res.code === 200) { ElMessage.success('修改成功'); showEdit.value = false; loadData() } else { ElMessage.error(res.msg) }
}

function handleDelete(id) {
  ElMessageBox.confirm('确定删除该用户？', '提示', { type: 'warning' }).then(async () => {
    await http.delete('/users/delete/' + id); ElMessage.success('已删除'); loadData()
  }).catch(() => {})
}
</script>
