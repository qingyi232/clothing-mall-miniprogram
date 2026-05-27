<template>
  <div class="login-container">
    <div class="login-left">
      <div class="brand-area">
        <div class="brand-icon">
          <el-icon :size="48" color="#fff"><ShoppingBag /></el-icon>
        </div>
        <h1 class="brand-title">服装商城</h1>
        <p class="brand-desc">后台管理系统</p>
        <div class="brand-features">
          <div class="feature-item"><el-icon><Goods /></el-icon><span>商品管理</span></div>
          <div class="feature-item"><el-icon><User /></el-icon><span>用户管理</span></div>
          <div class="feature-item"><el-icon><Document /></el-icon><span>订单管理</span></div>
          <div class="feature-item"><el-icon><DataAnalysis /></el-icon><span>数据统计</span></div>
        </div>
      </div>
    </div>
    <div class="login-right">
      <div class="login-card">
        <h2 class="login-title">欢迎登录</h2>
        <p class="login-subtitle">服装商城后台管理系统</p>
        <el-form :model="form" label-width="0" style="margin-top:36px">
          <el-form-item>
            <el-input v-model="form.username" prefix-icon="User" placeholder="请输入管理员账号" size="large" clearable />
          </el-form-item>
          <el-form-item>
            <el-input v-model="form.password" prefix-icon="Lock" placeholder="请输入密码" type="password" size="large" show-password @keyup.enter="doLogin" />
          </el-form-item>
          <el-button type="primary" size="large" class="login-btn" :loading="loading" @click="doLogin">登 录</el-button>
        </el-form>
        <p class="login-footer">Cloth Mall Admin &copy; 2026</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import http from '../api/http'

const router = useRouter()
const form = reactive({ username: '', password: '' })
const loading = ref(false)

async function doLogin() {
  if (!form.username || !form.password) return ElMessage.warning('请输入账号密码')
  loading.value = true
  try {
    const res = await http.post('/auth/login', { ...form, role: '管理员' })
    if (res.code === 200) {
      localStorage.setItem('admin_token', res.data.token)
      localStorage.setItem('admin_user', JSON.stringify(res.data.user))
      ElMessage.success('登录成功')
      router.push('/')
    } else {
      ElMessage.error(res.msg || '登录失败')
    }
  } catch (e) { /* handled */ }
  loading.value = false
}
</script>

<style scoped>
.login-container { min-height: 100vh; display: flex; }
.login-left { flex: 1; background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%); display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden; }
.login-left::before { content: ''; position: absolute; width: 400px; height: 400px; border-radius: 50%; background: rgba(255,107,107,0.08); top: -100px; left: -100px; }
.login-left::after { content: ''; position: absolute; width: 300px; height: 300px; border-radius: 50%; background: rgba(66,133,244,0.06); bottom: -80px; right: -80px; }
.brand-area { text-align: center; color: #fff; z-index: 1; }
.brand-icon { width: 96px; height: 96px; border-radius: 24px; background: linear-gradient(135deg, #FF6B6B, #FF8E53); display: flex; align-items: center; justify-content: center; margin: 0 auto 24px; box-shadow: 0 12px 32px rgba(255,107,107,0.4); }
.brand-title { font-size: 36px; font-weight: 800; letter-spacing: 4px; margin-bottom: 8px; }
.brand-desc { font-size: 16px; color: rgba(255,255,255,0.6); letter-spacing: 8px; }
.brand-features { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 48px; }
.feature-item { display: flex; align-items: center; gap: 10px; color: rgba(255,255,255,0.5); font-size: 14px; }
.feature-item .el-icon { font-size: 18px; color: rgba(255,255,255,0.3); }
.login-right { width: 480px; display: flex; align-items: center; justify-content: center; background: #f8f9fb; }
.login-card { width: 360px; }
.login-title { font-size: 28px; font-weight: 700; color: #1a1a2e; margin-bottom: 4px; }
.login-subtitle { font-size: 14px; color: #999; }
.login-btn { width: 100%; border-radius: 10px; background: linear-gradient(135deg, #FF6B6B, #FF8E53); border: none; font-weight: 600; letter-spacing: 4px; height: 46px; font-size: 16px; }
.login-btn:hover { background: linear-gradient(135deg, #FF8E53, #FF6B6B); }
.login-footer { text-align: center; margin-top: 40px; font-size: 12px; color: #ccc; }
</style>
