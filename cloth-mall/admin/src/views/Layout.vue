<template>
  <el-container style="min-height:100vh">
    <el-aside width="220px" style="background:#304156">
      <div class="logo">服装商城管理</div>
      <el-menu :default-active="$route.path" router background-color="#304156" text-color="#bfcbd9" active-text-color="#409EFF" :unique-opened="true">
        <el-menu-item index="/dashboard"><el-icon><Odometer /></el-icon><span>首页概览</span></el-menu-item>
        <el-menu-item index="/users"><el-icon><User /></el-icon><span>用户管理</span></el-menu-item>
        <el-menu-item index="/goods"><el-icon><Goods /></el-icon><span>商品管理</span></el-menu-item>
        <el-menu-item index="/classify"><el-icon><Menu /></el-icon><span>分类管理</span></el-menu-item>
        <el-menu-item index="/orders"><el-icon><Document /></el-icon><span>订单管理</span></el-menu-item>
        <el-menu-item index="/discuss"><el-icon><ChatLineSquare /></el-icon><span>评价管理</span></el-menu-item>
        <el-menu-item index="/news"><el-icon><Notification /></el-icon><span>资讯管理</span></el-menu-item>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header style="display:flex;align-items:center;justify-content:space-between;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,0.08)">
        <span style="font-size:18px;font-weight:600;color:#333">{{ $route.meta.title || '后台管理' }}</span>
        <div style="display:flex;align-items:center;gap:16px">
          <span style="color:#666">{{ adminUser?.nickname || '管理员' }}</span>
          <el-button type="danger" text @click="logout">退出</el-button>
        </div>
      </el-header>
      <el-main style="background:#f0f2f5;padding:20px"><router-view /></el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const adminUser = computed(() => {
  try { return JSON.parse(localStorage.getItem('admin_user')) } catch { return null }
})

function logout() {
  localStorage.removeItem('admin_token')
  localStorage.removeItem('admin_user')
  router.push('/login')
}
</script>

<style scoped>
.logo { color: #fff; font-size: 20px; font-weight: 700; text-align: center; padding: 20px 0; border-bottom: 1px solid rgba(255,255,255,0.1); }
</style>
