const { get, put, del } = require('../../utils/request');

Page({
  data: { allOrders: [], orderList: [], currentStatus: '' },

  onLoad(options) {
    if (options.status) this.setData({ currentStatus: options.status });
  },

  onShow() { this.loadOrders(); },

  async loadOrders() {
    const res = await get('/api/orders/list', { page: 1, limit: 100 });
    if (res.code === 200) {
      const all = res.data.list || [];
      this.setData({ allOrders: all });
      this.filterOrders();
    }
  },

  filterOrders() {
    const status = this.data.currentStatus;
    let filtered = this.data.allOrders;
    if (status) {
      filtered = this.data.allOrders.filter(o => o.status === status);
    }
    this.setData({ orderList: filtered });
  },

  onTabChange(e) {
    this.setData({ currentStatus: e.currentTarget.dataset.status || '' });
    this.filterOrders();
  },

  async payOrder(e) {
    const orderid = e.currentTarget.dataset.orderid;
    wx.showModal({
      title: '提示', content: '是否支付订单？',
      success: async (r) => {
        if (r.confirm) {
          const res = await put('/api/orders/pay', { orderid, type: 1 });
          if (res.code === 200) {
            wx.showToast({ title: '支付成功', icon: 'success' });
            this.loadOrders();
          } else {
            wx.showToast({ title: res.msg || '支付失败', icon: 'none' });
          }
        }
      }
    });
  },

  async deleteOrder(e) {
    const id = e.currentTarget.dataset.id;
    wx.showModal({
      title: '提示', content: '确定删除该订单？',
      success: async (r) => {
        if (r.confirm) {
          await del('/api/orders/delete/' + id);
          this.loadOrders();
        }
      }
    });
  },

  goDetail(e) {
    wx.navigateTo({ url: '/pages/detail/detail?id=' + e.currentTarget.dataset.id });
  }
});
