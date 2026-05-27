const { get } = require('../../utils/request');

Page({
  data: {
    banners: [],
    navList: [
      { icon: '/images/nav-shirt.svg', color: '#FF6B6B', name: '上衣', type: '上衣' },
      { icon: '/images/nav-pants.svg', color: '#4285F4', name: '裤子', type: '裤子' },
      { icon: '/images/nav-dress.svg', color: '#E91E63', name: '裙子', type: '裙子' },
      { icon: '/images/nav-coat.svg', color: '#795548', name: '外套', type: '外套' },
      { icon: '/images/nav-shoe.svg', color: '#4CAF50', name: '鞋子', type: '鞋子' },
      { icon: '/images/nav-gem.svg', color: '#9C27B0', name: '配饰', type: '配饰' },
      { icon: '/images/nav-news.svg', color: '#FF9800', name: '资讯', type: 'news' },
      { icon: '/images/nav-gift.svg', color: '#F44336', name: '优惠', type: 'promo' }
    ],
    newsList: [],
    recommendList: []
  },

  onLoad() {
    this.loadBanners();
    this.loadRecommend();
    this.loadNews();
  },

  onShow() {
    this.loadRecommend();
  },

  async loadBanners() {
    try {
      const res = await get('/api/goods/recommend');
      if (res.code === 200 && res.data.length > 0) {
        this.setData({ banners: res.data.slice(0, 3).map(g => g.picture).filter(Boolean) });
      }
    } catch (e) { console.error(e); }
  },

  async loadRecommend() {
    try {
      const res = await get('/api/goods/recommend');
      if (res.code === 200) {
        this.setData({ recommendList: res.data });
      }
    } catch (e) { console.error(e); }
  },

  async loadNews() {
    try {
      const res = await get('/api/news/list', { page: 1, limit: 3 });
      if (res.code === 200) {
        this.setData({ newsList: res.data.list || [] });
      }
    } catch (e) { console.error(e); }
  },

  goSearch() {
    wx.navigateTo({ url: '/pages/search/search' });
  },

  onNavTap(e) {
    const item = e.currentTarget.dataset.item;
    if (item.type === 'news') {
      wx.navigateTo({ url: '/pages/news/news' });
    } else if (item.type === 'promo') {
      wx.showToast({ title: '敬请期待', icon: 'none' });
    } else {
      wx.switchTab({ url: '/pages/category/category' });
    }
  },

  goDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: '/pages/detail/detail?id=' + id });
  },

  goNews() {
    wx.navigateTo({ url: '/pages/news/news' });
  },

  goNewsDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: '/pages/newsDetail/newsDetail?id=' + id });
  },

  onPullDownRefresh() {
    this.loadRecommend();
    this.loadNews();
    wx.stopPullDownRefresh();
  }
});
