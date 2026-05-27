const { post } = require('../../utils/request');
const app = getApp();

Page({
  data: {
    username: '',
    password: '',
    showPwd: false,
    loading: false
  },

  onUsernameInput(e) { this.setData({ username: e.detail.value }); },
  onPasswordInput(e) { this.setData({ password: e.detail.value }); },
  togglePwd() { this.setData({ showPwd: !this.data.showPwd }); },

  async doLogin() {
    const { username, password } = this.data;
    if (!username || !password) {
      wx.showToast({ title: '请输入用户名和密码', icon: 'none' });
      return;
    }
    this.setData({ loading: true });
    try {
      const res = await post('/api/auth/login', { username, password });
      if (res.code === 200) {
        app.globalData.token = res.data.token;
        app.globalData.userInfo = res.data.user;
        wx.setStorageSync('token', res.data.token);
        wx.setStorageSync('userInfo', res.data.user);
        wx.showToast({ title: '登录成功', icon: 'success' });
        setTimeout(() => {
          wx.switchTab({ url: '/pages/index/index' });
        }, 1000);
      } else {
        wx.showToast({ title: res.msg || '登录失败', icon: 'none' });
      }
    } catch (e) {
      wx.showToast({ title: '网络异常', icon: 'none' });
    }
    this.setData({ loading: false });
  },

  goRegister() {
    wx.navigateTo({ url: '/pages/register/register' });
  }
});
