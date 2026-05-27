const { get, post, put, del } = require('../../utils/request');
const app = getApp();

Page({
  data: {
    userInfo: null,
    showFav: false,
    favList: [],
    showEditProfile: false,
    editForm: { nickname: '', phone: '', email: '', sex: '' },
    showCharge: false,
    chargeAmount: 100,
    chargeCustom: ''
  },

  onShow() {
    if (app.globalData.token) {
      this.loadUserInfo();
    } else {
      this.setData({ userInfo: null });
    }
  },

  async loadUserInfo() {
    const res = await get('/api/auth/session');
    if (res.code === 200) {
      this.setData({ userInfo: res.data });
      app.globalData.userInfo = res.data;
      wx.setStorageSync('userInfo', res.data);
    }
  },

  stopEvent() {},

  goLogin() { wx.navigateTo({ url: '/pages/login/login' }); },

  goOrder(e) {
    const status = e.currentTarget.dataset.status;
    wx.navigateTo({ url: '/pages/order/order' + (status ? '?status=' + status : '') });
  },

  goAddress() { wx.navigateTo({ url: '/pages/address/address' }); },

  async goFav() {
    wx.showLoading({ title: '加载中' });
    const res = await get('/api/storeup/list', { tablename: 'fuzhuangshangpin' });
    wx.hideLoading();
    if (res.code === 200) {
      this.setData({ favList: res.data || [], showFav: true });
    }
  },

  closeFav() { this.setData({ showFav: false }); },

  goFavDetail(e) {
    const id = e.currentTarget.dataset.id;
    this.setData({ showFav: false });
    wx.navigateTo({ url: '/pages/detail/detail?id=' + id });
  },

  async removeFav(e) {
    const id = e.currentTarget.dataset.id;
    wx.showModal({
      title: '提示', content: '确定取消收藏？',
      success: async (r) => {
        if (r.confirm) {
          await del('/api/storeup/delete/' + id);
          wx.showToast({ title: '已取消', icon: 'success' });
          const res = await get('/api/storeup/list', { tablename: 'fuzhuangshangpin' });
          if (res.code === 200) this.setData({ favList: res.data || [] });
        }
      }
    });
  },

  showRecharge() { this.setData({ showCharge: true, chargeAmount: 100, chargeCustom: '' }); },
  closeCharge() { this.setData({ showCharge: false }); },
  selectCharge(e) { this.setData({ chargeAmount: e.currentTarget.dataset.amount, chargeCustom: '' }); },
  onChargeInput(e) { this.setData({ chargeCustom: e.detail.value, chargeAmount: 0 }); },

  async doCharge() {
    const amount = this.data.chargeCustom ? Number(this.data.chargeCustom) : this.data.chargeAmount;
    if (!amount || amount <= 0) return wx.showToast({ title: '请选择或输入金额', icon: 'none' });
    const res = await post('/api/charge/add', { money: amount });
    if (res.code === 200) {
      wx.showToast({ title: '充值成功', icon: 'success' });
      this.setData({ showCharge: false });
      this.loadUserInfo();
    } else {
      wx.showToast({ title: res.msg || '充值失败', icon: 'none' });
    }
  },

  goNews() { wx.navigateTo({ url: '/pages/news/news' }); },

  editProfile() {
    const u = this.data.userInfo;
    this.setData({
      showEditProfile: true,
      editForm: { nickname: u.nickname || '', phone: u.phone || '', email: u.email || '', sex: u.sex || '' }
    });
  },

  closeEditProfile() { this.setData({ showEditProfile: false }); },

  onEditInput(e) {
    this.setData({ ['editForm.' + e.currentTarget.dataset.field]: e.detail.value });
  },

  async saveProfile() {
    const res = await put('/api/users/update', this.data.editForm);
    if (res.code === 200) {
      wx.showToast({ title: '保存成功', icon: 'success' });
      this.setData({ showEditProfile: false });
      this.loadUserInfo();
    } else {
      wx.showToast({ title: res.msg || '保存失败', icon: 'none' });
    }
  },

  doLogout() {
    wx.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('token');
          wx.removeStorageSync('userInfo');
          app.globalData.token = '';
          app.globalData.userInfo = null;
          this.setData({ userInfo: null, showFav: false, showEditProfile: false });
          wx.showToast({ title: '已退出', icon: 'success' });
        }
      }
    });
  }
});
