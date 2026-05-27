const { post } = require('../../utils/request');

Page({
  data: { username: '', nickname: '', phone: '', password: '', password2: '', loading: false },

  onInput(e) {
    this.setData({ [e.currentTarget.dataset.field]: e.detail.value });
  },

  async doRegister() {
    const { username, password, password2, nickname, phone } = this.data;
    if (!username || !password) {
      return wx.showToast({ title: '请输入用户名和密码', icon: 'none' });
    }
    if (password !== password2) {
      return wx.showToast({ title: '两次密码不一致', icon: 'none' });
    }
    if (password.length < 4) {
      return wx.showToast({ title: '密码至少4位', icon: 'none' });
    }
    this.setData({ loading: true });
    try {
      const res = await post('/api/auth/register', { username, password, nickname, phone });
      if (res.code === 200) {
        wx.showToast({ title: '注册成功', icon: 'success' });
        setTimeout(() => wx.navigateBack(), 1200);
      } else {
        wx.showToast({ title: res.msg || '注册失败', icon: 'none' });
      }
    } catch (e) {
      wx.showToast({ title: '网络异常', icon: 'none' });
    }
    this.setData({ loading: false });
  },

  goLogin() { wx.navigateBack(); }
});
