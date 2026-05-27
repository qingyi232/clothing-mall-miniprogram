const router = require('express').Router();
const bcrypt = require('bcryptjs');
const db = require('../db');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.get('/list', adminMiddleware, async (req, res) => {
  try {
    const { page = 1, limit = 10, username = '' } = req.query;
    const where = {};
    if (username) where.username = `%${username}%`;
    const result = await db.page('users', Number(page), Number(limit), where);
    result.list = result.list.map(u => { const { password, ...rest } = u; return rest; });
    res.json({ code: 200, data: result });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.get('/info/:id', adminMiddleware, async (req, res) => {
  try {
    const user = await db.queryOne('SELECT * FROM users WHERE id = ?', [req.params.id]);
    if (!user) return res.json({ code: 400, msg: '用户不存在' });
    const { password, ...userData } = user;
    res.json({ code: 200, data: userData });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.post('/add', adminMiddleware, async (req, res) => {
  try {
    const { username, password, role, nickname, phone, email } = req.body;
    if (!username || !password) return res.json({ code: 400, msg: '用户名和密码不能为空' });
    const existing = await db.queryOne('SELECT id FROM users WHERE username = ?', [username]);
    if (existing) return res.json({ code: 400, msg: '用户名已存在' });
    const hash = await bcrypt.hash(password, 10);
    await db.insert('users', { username, password: hash, role: role || '普通用户', nickname: nickname || username, phone: phone || '', email: email || '' });
    res.json({ code: 200, msg: '添加成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.put('/update', authMiddleware, async (req, res) => {
  try {
    const { id, nickname, phone, email, avatar, sex } = req.body;
    const targetId = id || req.user.id;
    if (req.user.role !== '管理员' && targetId !== req.user.id) return res.json({ code: 403, msg: '无权限' });
    const data = {};
    if (nickname !== undefined) data.nickname = nickname;
    if (phone !== undefined) data.phone = phone;
    if (email !== undefined) data.email = email;
    if (avatar !== undefined) data.avatar = avatar;
    if (sex !== undefined) data.sex = sex;
    await db.update('users', data, { id: targetId });
    res.json({ code: 200, msg: '更新成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.put('/password', authMiddleware, async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const user = await db.queryOne('SELECT password FROM users WHERE id = ?', [req.user.id]);
    const valid = await bcrypt.compare(oldPassword, user.password);
    if (!valid) return res.json({ code: 400, msg: '原密码错误' });
    const hash = await bcrypt.hash(newPassword, 10);
    await db.update('users', { password: hash }, { id: req.user.id });
    res.json({ code: 200, msg: '密码修改成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.delete('/delete/:id', adminMiddleware, async (req, res) => {
  try {
    await db.remove('users', { id: req.params.id });
    res.json({ code: 200, msg: '删除成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

module.exports = router;
