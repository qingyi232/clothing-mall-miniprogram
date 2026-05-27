const { get, post } = require('../../utils/request');
const app = getApp();

Page({
  data: { goods: null, discussions: [], isFav: false, goodsId: 0, commentText: '', commentRating: 5, hasPurchased: false },

  onLoad(options) {
    this.setData({ goodsId: options.id });
    this.loadGoods();
    this.loadDiscuss();
    this.checkFav();
    this.checkPurchased();
  },

  async loadGoods() {
    const res = await get('/api/goods/detail/' + this.data.goodsId);
    if (res.code === 200) this.setData({ goods: res.data });
  },

  async loadDiscuss() {
    const res = await get('/api/discuss/list', { refid: this.data.goodsId, limit: 20 });
    if (res.code === 200) this.setData({ discussions: res.data.list || [] });
  },

  async checkFav() {
    if (!app.globalData.token) return;
    const res = await get('/api/storeup/check', { refid: this.data.goodsId, tablename: 'fuzhuangshangpin' });
    if (res.code === 200) this.setData({ isFav: res.data });
  },

  async toggleFav() {
    if (!app.globalData.token) {
      return wx.navigateTo({ url: '/pages/login/login' });
    }
    if (this.data.isFav) {
      const list = await get('/api/storeup/list', { tablename: 'fuzhuangshangpin' });
      if (list.code === 200) {
        const fav = list.data.find(f => f.refid == this.data.goodsId);
        if (fav) {
          await require('../../utils/request').del('/api/storeup/delete/' + fav.id);
          this.setData({ isFav: false });
          wx.showToast({ title: '已取消收藏', icon: 'none' });
        }
      }
    } else {
      const g = this.data.goods;
      await post('/api/storeup/add', { refid: g.id, tablename: 'fuzhuangshangpin', name: g.shangpinmingcheng, picture: g.picture });
      this.setData({ isFav: true });
      wx.showToast({ title: '收藏成功', icon: 'success' });
    }
  },

  async addToCart() {
    if (!app.globalData.token) {
      return wx.navigateTo({ url: '/pages/login/login' });
    }
    const g = this.data.goods;
    const res = await post('/api/cart/add', { goodid: g.id, goodname: g.shangpinmingcheng, picture: g.picture, price: g.jiage, buynumber: 1 });
    if (res.code === 200) {
      wx.showToast({ title: '已加入购物车', icon: 'success' });
    } else {
      wx.showToast({ title: res.msg || '操作失败', icon: 'none' });
    }
  },

  buyNow() {
    if (!app.globalData.token) {
      return wx.navigateTo({ url: '/pages/login/login' });
    }
    const g = this.data.goods;
    wx.setStorageSync('checkoutItems', [{ goodid: g.id, goodname: g.shangpinmingcheng, picture: g.picture, price: g.jiage, buynumber: 1 }]);
    wx.navigateTo({ url: '/pages/checkout/checkout' });
  },

  async checkPurchased() {
    if (!app.globalData.token) return;
    const res = await get('/api/orders/list', { page: 1, limit: 100 });
    if (res.code === 200) {
      const orders = res.data.list || [];
      const purchased = orders.some(o => String(o.goodid) === String(this.data.goodsId) && (o.status === '已支付' || o.status === '已发货' || o.status === '已完成'));
      this.setData({ hasPurchased: purchased });
    }
  },

  onCommentInput(e) { this.setData({ commentText: e.detail.value }); },

  setRating(e) { this.setData({ commentRating: e.currentTarget.dataset.rating }); },

  async submitComment() {
    if (!app.globalData.token) {
      return wx.navigateTo({ url: '/pages/login/login' });
    }
    if (!this.data.commentText.trim()) {
      return wx.showToast({ title: '请输入评论内容', icon: 'none' });
    }
    const res = await post('/api/discuss/add', {
      refid: this.data.goodsId,
      content: this.data.commentText,
      rating: this.data.commentRating
    });
    if (res.code === 200) {
      wx.showToast({ title: '评论成功', icon: 'success' });
      this.setData({ commentText: '', commentRating: 5 });
      this.loadDiscuss();
    } else {
      wx.showToast({ title: res.msg || '评论失败', icon: 'none' });
    }
  }
});
