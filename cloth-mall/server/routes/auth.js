const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');
const config = require('../config');
const { authMiddleware } = require('../middleware/auth');

router.post('/register', async (req, res) => {
  try {
    const { username, password, phone, nickname } = req.body;
    if (!username || !password) return res.json({ code: 400, msg: '用户名和密码不能为空' });
    const existing = await db.queryOne('SELECT id FROM users WHERE username = ?', [username]);
    if (existing) return res.json({ code: 400, msg: '用户名已存在' });
    const hash = await bcrypt.hash(password, 10);
    await db.insert('users', { username, password: hash, phone: phone || '', nickname: nickname || username, role: '普通用户' });
    res.json({ code: 200, msg: '注册成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { username, password, role } = req.body;
    if (!username || !password) return res.json({ code: 400, msg: '用户名和密码不能为空' });
    const user = await db.queryOne('SELECT * FROM users WHERE username = ?', [username]);
    if (!user) return res.json({ code: 400, msg: '用户不存在' });
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.json({ code: 400, msg: '密码错误' });
    if (role && user.role !== role) return res.json({ code: 400, msg: '用户角色不匹配' });
    const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, config.jwt.secret, { expiresIn: config.jwt.expiresIn });
    const { password: _, ...userData } = user;
    res.json({ code: 200, data: { token, user: userData }, msg: '登录成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.get('/session', authMiddleware, async (req, res) => {
  try {
    const user = await db.queryOne('SELECT * FROM users WHERE id = ?', [req.user.id]);
    if (!user) return res.json({ code: 400, msg: '用户不存在' });
    const { password: _, ...userData } = user;
    res.json({ code: 200, data: userData });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

module.exports = router;
