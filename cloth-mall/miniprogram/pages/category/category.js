const { get } = require('../../utils/request');

Page({
  data: { typeList: [], goodsList: [], currentType: '', page: 1, total: 0, loading: false, hasMore: true },

  onLoad() {
    this.loadTypes();
    this.loadGoods();
  },

  async loadTypes() {
    const res = await get('/api/classify/list');
    if (res.code === 200) this.setData({ typeList: res.data });
  },

  async loadGoods() {
    if (this.data.loading || !this.data.hasMore) return;
    this.setData({ loading: true });
    const params = { page: this.data.page, limit: 10 };
    if (this.data.currentType) params.shangpinleixing = this.data.currentType;
    const res = await get('/api/goods/list', params);
    if (res.code === 200) {
      const list = this.data.page === 1 ? res.data.list : this.data.goodsList.concat(res.data.list);
      this.setData({
        goodsList: list,
        total: res.data.total,
        hasMore: list.length < res.data.total,
        loading: false
      });
    } else {
      this.setData({ loading: false });
    }
  },

  onTypeChange(e) {
    this.setData({ currentType: e.currentTarget.dataset.type, page: 1, goodsList: [], hasMore: true });
    this.loadGoods();
  },

  loadMore() {
    if (this.data.hasMore) {
      this.setData({ page: this.data.page + 1 });
      this.loadGoods();
    }
  },

  goDetail(e) {
    wx.navigateTo({ url: '/pages/detail/detail?id=' + e.currentTarget.dataset.id });
  }
});
