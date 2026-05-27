const { get, post, del } = require('../../utils/request');

Page({
  data: { items: [], address: null, totalPrice: '0.00', fromCart: false },

  onLoad(options) {
    this.setData({ fromCart: options.fromCart === '1' });
    const items = wx.getStorageSync('checkoutItems') || [];
    const total = items.reduce((s, i) => s + Number(i.price) * i.buynumber, 0).toFixed(2);
    this.setData({ items, totalPrice: total });
    this.loadDefaultAddress();
  },

  async loadDefaultAddress() {
    const res = await get('/api/address/list');
    if (res.code === 200 && res.data.length > 0) {
      const def = res.data.find(a => a.isdefault) || res.data[0];
      this.setData({ address: def });
    }
  },

  goAddress() {
    wx.navigateTo({ url: '/pages/address/address?select=1' });
  },

  async submitOrder() {
    if (!this.data.address) {
      return wx.showToast({ title: '请选择收货地址', icon: 'none' });
    }
    const res = await post('/api/orders/create', {
      items: this.data.items,
      addressId: this.data.address.id,
      type: 1
    });
    if (res.code === 200) {
      if (this.data.fromCart) {
        await del('/api/cart/clear');
      }
      wx.removeStorageSync('checkoutItems');
      wx.showToast({ title: '下单成功', icon: 'success' });
      setTimeout(() => {
        wx.redirectTo({ url: '/pages/order/order?status=待付款' });
      }, 1200);
    } else {
      wx.showToast({ title: res.msg || '下单失败', icon: 'none' });
    }
  }
});
