const { get } = require('../../utils/request');
Page({
  data: { newsList: [] },
  onLoad() { this.loadNews(); },
  async loadNews() {
    const res = await get('/api/news/list', { page: 1, limit: 20 });
    if (res.code === 200) this.setData({ newsList: res.data.list || [] });
  },
  goDetail(e) { wx.navigateTo({ url: '/pages/newsDetail/newsDetail?id=' + e.currentTarget.dataset.id }); }
});
