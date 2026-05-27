import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/login', name: 'Login', component: () => import('../views/Login.vue') },
  {
    path: '/',
    component: () => import('../views/Layout.vue'),
    redirect: '/dashboard',
    children: [
      { path: 'dashboard', name: 'Dashboard', component: () => import('../views/Dashboard.vue'), meta: { title: '首页概览' } },
      { path: 'users', name: 'Users', component: () => import('../views/Users.vue'), meta: { title: '用户管理' } },
      { path: 'goods', name: 'Goods', component: () => import('../views/Goods.vue'), meta: { title: '商品管理' } },
      { path: 'orders', name: 'Orders', component: () => import('../views/Orders.vue'), meta: { title: '订单管理' } },
      { path: 'news', name: 'News', component: () => import('../views/News.vue'), meta: { title: '资讯管理' } },
      { path: 'classify', name: 'Classify', component: () => import('../views/Classify.vue'), meta: { title: '分类管理' } },
      { path: 'discuss', name: 'Discuss', component: () => import('../views/Discuss.vue'), meta: { title: '评价管理' } },
    ]
  }
]

const router = createRouter({ history: createWebHashHistory(), routes })

router.beforeEach((to, from, next) => {
  if (to.path !== '/login' && !localStorage.getItem('admin_token')) {
    next('/login')
  } else {
    next()
  }
})

export default router
