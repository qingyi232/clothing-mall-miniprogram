const { get, post, put, del } = require('../../utils/request');

Page({
  data: { addressList: [], showForm: false, form: { name: '', phone: '', address: '' }, selectMode: false },

  onLoad(options) {
    if (options.select) this.setData({ selectMode: true });
  },

  onShow() { this.loadList(); },

  async loadList() {
    const res = await get('/api/address/list');
    if (res.code === 200) this.setData({ addressList: res.data || [] });
  },

  onFormInput(e) {
    this.setData({ ['form.' + e.currentTarget.dataset.field]: e.detail.value });
  },

  toggleForm() { this.setData({ showForm: !this.data.showForm }); },

  async saveAddr() {
    const { name, phone, address } = this.data.form;
    if (!name || !phone || !address) return wx.showToast({ title: '请填写完整', icon: 'none' });
    const res = await post('/api/address/add', { name, phone, address, isdefault: this.data.addressList.length === 0 });
    if (res.code === 200) {
      wx.showToast({ title: '添加成功', icon: 'success' });
      this.setData({ showForm: false, form: { name: '', phone: '', address: '' } });
      this.loadList();
    }
  },

  async setDefault(e) {
    const id = e.currentTarget.dataset.id;
    await put('/api/address/update', { id, isdefault: true });
    this.loadList();
  },

  async deleteAddr(e) {
    wx.showModal({
      title: '提示', content: '确定删除？',
      success: async (r) => {
        if (r.confirm) {
          await del('/api/address/delete/' + e.currentTarget.dataset.id);
          this.loadList();
        }
      }
    });
  },

  selectAddr(e) {
    if (this.data.selectMode) {
      const pages = getCurrentPages();
      const prev = pages[pages.length - 2];
      if (prev) prev.setData({ address: e.currentTarget.dataset.item });
      wx.navigateBack();
    }
  }
});
