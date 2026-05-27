const app = getApp();

function request(url, method = 'GET', data = {}) {
  return new Promise((resolve, reject) => {
    wx.request({
      url: app.globalData.baseUrl + url,
      method,
      data,
      header: {
        'Content-Type': 'application/json',
        'Authorization': app.globalData.token ? 'Bearer ' + app.globalData.token : ''
      },
      success(res) {
        if (res.data.code === 401) {
          wx.removeStorageSync('token');
          wx.removeStorageSync('userInfo');
          app.globalData.token = '';
          app.globalData.userInfo = null;
          wx.navigateTo({ url: '/pages/login/login' });
          reject(new Error('请先登录'));
          return;
        }
        resolve(res.data);
      },
      fail(err) {
        wx.showToast({ title: '网络异常', icon: 'none' });
        reject(err);
      }
    });
  });
}

function get(url, data = {}) {
  return request(url, 'GET', data);
}

function post(url, data = {}) {
  return request(url, 'POST', data);
}

function put(url, data = {}) {
  return request(url, 'PUT', data);
}

function del(url, data = {}) {
  return request(url, 'DELETE', data);
}

module.exports = { request, get, post, put, del };
