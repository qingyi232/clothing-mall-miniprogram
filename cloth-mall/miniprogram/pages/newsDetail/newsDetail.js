const { get } = require('../../utils/request');
Page({
  data: { news: null },
  onLoad(options) { this.loadDetail(options.id); },
  async loadDetail(id) {
    const res = await get('/api/news/detail/' + id);
    if (res.code === 200) this.setData({ news: res.data });
  }
});
