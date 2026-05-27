<template>
  <el-card>
    <template #header>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span>商品管理</span>
        <el-button type="primary" @click="openAdd">添加商品</el-button>
      </div>
    </template>
    <el-table :data="list" stripe v-loading="loading">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column label="图片" width="70"><template #default="{row}"><el-image v-if="row.picture" :src="row.picture" style="width:40px;height:40px;border-radius:6px" fit="cover" /></template></el-table-column>
      <el-table-column prop="shangpinmingcheng" label="商品名称" min-width="140" />
      <el-table-column prop="shangpinleixing" label="分类" width="80" />
      <el-table-column prop="pinpai" label="品牌" width="100" />
      <el-table-column label="价格" width="100"><template #default="{row}">¥{{ row.jiage }}</template></el-table-column>
      <el-table-column prop="kucun" label="库存" width="70" />
      <el-table-column prop="xiaoliang" label="销量" width="70" />
      <el-table-column prop="onshelves" label="状态" width="80"><template #default="{row}"><el-tag :type="row.onshelves === '已上架' ? 'success' : 'info'" size="small">{{ row.onshelves }}</el-tag></template></el-table-column>
      <el-table-column label="操作" width="160">
        <template #default="{row}">
          <el-button type="primary" text size="small" @click="openEdit(row)">编辑</el-button>
          <el-button type="danger" text size="small" @click="handleDelete(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination style="margin-top:16px;justify-content:end" :current-page="page" :page-size="pageSize" :total="total" layout="total, prev, pager, next" @current-change="p => { page = p; loadData() }" />

    <el-dialog v-model="showDialog" :title="isEdit ? '编辑商品' : '添加商品'" width="600px">
      <el-form :model="form" label-width="90px">
        <el-form-item label="商品名称"><el-input v-model="form.shangpinmingcheng" /></el-form-item>
        <el-row :gutter="16">
          <el-col :span="12"><el-form-item label="分类"><el-input v-model="form.shangpinleixing" /></el-form-item></el-col>
          <el-col :span="12"><el-form-item label="品牌"><el-input v-model="form.pinpai" /></el-form-item></el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12"><el-form-item label="价格"><el-input-number v-model="form.jiage" :min="0" :precision="2" /></el-form-item></el-col>
          <el-col :span="12"><el-form-item label="原价"><el-input-number v-model="form.yuanjia" :min="0" :precision="2" /></el-form-item></el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12"><el-form-item label="库存"><el-input-number v-model="form.kucun" :min="0" /></el-form-item></el-col>
          <el-col :span="12"><el-form-item label="状态"><el-select v-model="form.onshelves"><el-option label="已上架" value="已上架" /><el-option label="已下架" value="已下架" /></el-select></el-form-item></el-col>
        </el-row>
        <el-form-item label="尺寸"><el-input v-model="form.chicun" /></el-form-item>
        <el-form-item label="颜色"><el-input v-model="form.yanse" /></el-form-item>
        <el-form-item label="图片URL"><el-input v-model="form.picture" placeholder="输入商品图片地址" /></el-form-item>
        <el-form-item label="商品详情"><el-input v-model="form.content" type="textarea" :rows="4" /></el-form-item>
      </el-form>
      <template #footer><el-button @click="showDialog = false">取消</el-button><el-button type="primary" @click="doSave">保存</el-button></template>
    </el-dialog>
  </el-card>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import http from '../api/http'

const list = ref([]), loading = ref(false), page = ref(1), pageSize = ref(10), total = ref(0)
const showDialog = ref(false), isEdit = ref(false)
const defaultForm = { shangpinmingcheng: '', shangpinleixing: '', pinpai: '', chicun: '', yanse: '', jiage: 0, yuanjia: 0, kucun: 0, picture: '', content: '', onshelves: '已上架' }
const form = reactive({ ...defaultForm })

onMounted(() => loadData())

async function loadData() {
  loading.value = true
  const res = await http.get('/goods/list', { params: { page: page.value, limit: pageSize.value, onshelves: '' } })
  if (res.code === 200) { list.value = res.data.list; total.value = res.data.total }
  loading.value = false
}

function openAdd() { Object.assign(form, defaultForm); isEdit.value = false; showDialog.value = true }
function openEdit(row) { Object.assign(form, row); isEdit.value = true; showDialog.value = true }

async function doSave() {
  if (!form.shangpinmingcheng) return ElMessage.warning('商品名称不能为空')
  const url = isEdit.value ? '/goods/update' : '/goods/add'
  const method = isEdit.value ? 'put' : 'post'
  const res = await http[method](url, form)
  if (res.code === 200) { ElMessage.success('保存成功'); showDialog.value = false; loadData() } else { ElMessage.error(res.msg) }
}

function handleDelete(id) {
  ElMessageBox.confirm('确定删除该商品？', '提示', { type: 'warning' }).then(async () => {
    await http.delete('/goods/delete/' + id); ElMessage.success('已删除'); loadData()
  }).catch(() => {})
}
</script>
