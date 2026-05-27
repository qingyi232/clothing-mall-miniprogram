<template>
  <el-card>
    <template #header>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span>资讯管理</span>
        <el-button type="primary" @click="openAdd">发布资讯</el-button>
      </div>
    </template>
    <el-table :data="list" stripe v-loading="loading">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="title" label="标题" min-width="160" />
      <el-table-column prop="typename" label="分类" width="100" />
      <el-table-column prop="clicknum" label="点击" width="70" />
      <el-table-column label="操作" width="150">
        <template #default="{row}">
          <el-button type="primary" text size="small" @click="openEdit(row)">编辑</el-button>
          <el-button type="danger" text size="small" @click="handleDelete(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="showDialog" :title="isEdit ? '编辑资讯' : '发布资讯'" width="600px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="标题"><el-input v-model="form.title" /></el-form-item>
        <el-form-item label="分类"><el-input v-model="form.typename" /></el-form-item>
        <el-form-item label="简介"><el-input v-model="form.introduction" type="textarea" :rows="2" /></el-form-item>
        <el-form-item label="内容"><el-input v-model="form.content" type="textarea" :rows="6" /></el-form-item>
      </el-form>
      <template #footer><el-button @click="showDialog = false">取消</el-button><el-button type="primary" @click="doSave">保存</el-button></template>
    </el-dialog>
  </el-card>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import http from '../api/http'

const list = ref([]), loading = ref(false), showDialog = ref(false), isEdit = ref(false)
const defaultForm = { title: '', typename: '', introduction: '', content: '' }
const form = reactive({ ...defaultForm })

onMounted(() => loadData())

async function loadData() {
  loading.value = true
  const res = await http.get('/news/list', { params: { page: 1, limit: 50 } })
  if (res.code === 200) list.value = res.data.list
  loading.value = false
}

function openAdd() { Object.assign(form, defaultForm); isEdit.value = false; showDialog.value = true }
function openEdit(row) { Object.assign(form, row); isEdit.value = true; showDialog.value = true }

async function doSave() {
  if (!form.title) return ElMessage.warning('标题不能为空')
  const url = isEdit.value ? '/news/update' : '/news/add'
  const method = isEdit.value ? 'put' : 'post'
  const res = await http[method](url, form)
  if (res.code === 200) { ElMessage.success('保存成功'); showDialog.value = false; loadData() }
}

function handleDelete(id) {
  ElMessageBox.confirm('确定删除？', '提示', { type: 'warning' }).then(async () => {
    await http.delete('/news/delete/' + id); ElMessage.success('已删除'); loadData()
  }).catch(() => {})
}
</script>
