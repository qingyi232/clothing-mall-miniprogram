const { get } = require('../../utils/request');

Page({
  data: { keyword: '', resultList: [], searched: false },
  onInput(e) { this.setData({ keyword: e.detail.value }); },
  async doSearch() {
    if (!this.data.keyword.trim()) return wx.showToast({ title: '请输入关键词', icon: 'none' });
    const res = await get('/api/goods/list', { keyword: this.data.keyword, limit: 50 });
    if (res.code === 200) {
      this.setData({ resultList: res.data.list || [], searched: true });
    }
  },
  goDetail(e) { wx.navigateTo({ url: '/pages/detail/detail?id=' + e.currentTarget.dataset.id }); }
});
