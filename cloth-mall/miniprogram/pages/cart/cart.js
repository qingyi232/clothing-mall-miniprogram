const { get, put, del } = require('../../utils/request');
const app = getApp();

Page({
  data: { cartList: [], totalPrice: '0.00', totalCount: 0 },

  onShow() {
    if (!app.globalData.token) {
      wx.navigateTo({ url: '/pages/login/login' });
      return;
    }
    this.loadCart();
  },

  async loadCart() {
    const res = await get('/api/cart/list');
    if (res.code === 200) {
      const list = res.data || [];
      const totalPrice = list.reduce((s, i) => s + Number(i.price) * i.buynumber, 0).toFixed(2);
      const totalCount = list.reduce((s, i) => s + i.buynumber, 0);
      this.setData({ cartList: list, totalPrice, totalCount });
    }
  },

  async changeQty(e) {
    const { id, delta } = e.currentTarget.dataset;
    const item = this.data.cartList.find(i => i.id === id);
    if (!item) return;
    const newQty = item.buynumber + delta;
    if (newQty < 1) return;
    await put('/api/cart/update', { id, buynumber: newQty });
    this.loadCart();
  },

  async removeItem(e) {
    const id = e.currentTarget.dataset.id;
    wx.showModal({
      title: '提示',
      content: '确定要删除该商品吗？',
      success: async (res) => {
        if (res.confirm) {
          await del('/api/cart/delete/' + id);
          this.loadCart();
          wx.showToast({ title: '已删除', icon: 'success' });
        }
      }
    });
  },

  goCheckout() {
    if (this.data.cartList.length === 0) {
      return wx.showToast({ title: '购物车为空', icon: 'none' });
    }
    const items = this.data.cartList.map(i => ({
      goodid: i.goodid, goodname: i.goodname, picture: i.picture, price: i.price, buynumber: i.buynumber
    }));
    wx.setStorageSync('checkoutItems', items);
    wx.navigateTo({ url: '/pages/checkout/checkout?fromCart=1' });
  },

  goShopping() { wx.switchTab({ url: '/pages/index/index' }); },

  goDetail(e) {
    wx.navigateTo({ url: '/pages/detail/detail?id=' + e.currentTarget.dataset.id });
  }
});
