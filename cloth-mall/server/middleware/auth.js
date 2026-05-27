const jwt = require('jsonwebtoken');
const config = require('../config');

function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.json({ code: 401, msg: '请先登录' });
  try {
    const decoded = jwt.verify(token, config.jwt.secret);
    req.user = decoded;
    next();
  } catch (e) {
    res.json({ code: 401, msg: '登录已过期，请重新登录' });
  }
}

function adminMiddleware(req, res, next) {
  authMiddleware(req, res, () => {
    if (req.user.role !== '管理员') {
      return res.json({ code: 403, msg: '无权限访问' });
    }
    next();
  });
}

module.exports = { authMiddleware, adminMiddleware };
