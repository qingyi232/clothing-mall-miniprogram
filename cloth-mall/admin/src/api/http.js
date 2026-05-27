import axios from 'axios'
import { ElMessage } from 'element-plus'

const http = axios.create({ baseURL: '/api', timeout: 15000 })

http.interceptors.request.use(config => {
  const token = localStorage.getItem('admin_token')
  if (token) config.headers.Authorization = 'Bearer ' + token
  return config
})

http.interceptors.response.use(
  res => {
    const data = res.data
    if (data.code === 401) {
      localStorage.removeItem('admin_token')
      window.location.hash = '#/login'
      ElMessage.error('请重新登录')
      return Promise.reject(new Error('未登录'))
    }
    return data
  },
  err => {
    ElMessage.error('网络异常')
    return Promise.reject(err)
  }
)

export default http
