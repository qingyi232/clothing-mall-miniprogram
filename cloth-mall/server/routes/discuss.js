const router = require('express').Router();
const db = require('../db');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.get('/all', adminMiddleware, async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const offset = (Number(page) - 1) * Number(limit);
    const [countRows] = await db.pool.execute('SELECT COUNT(*) as total FROM discussfuzhuangshangpin');
    const [rows] = await db.pool.execute('SELECT * FROM discussfuzhuangshangpin ORDER BY id DESC LIMIT ? OFFSET ?', [String(limit), String(offset)]);
    res.json({ code: 200, data: { list: rows, total: countRows[0].total } });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.get('/list', async (req, res) => {
  try {
    const { refid, page = 1, limit = 10 } = req.query;
    if (!refid) return res.json({ code: 400, msg: '缺少商品ID' });
    const offset = (Number(page) - 1) * Number(limit);
    const [countRows] = await db.pool.execute('SELECT COUNT(*) as total FROM discussfuzhuangshangpin WHERE refid = ?', [refid]);
    const [rows] = await db.pool.execute('SELECT * FROM discussfuzhuangshangpin WHERE refid = ? ORDER BY id DESC LIMIT ? OFFSET ?', [refid, String(limit), String(offset)]);
    res.json({ code: 200, data: { list: rows, total: countRows[0].total } });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.post('/add', authMiddleware, async (req, res) => {
  try {
    const { refid, content, rating = 5 } = req.body;
    if (!refid || !content) return res.json({ code: 400, msg: '缺少必要参数' });
    const user = await db.queryOne('SELECT nickname, avatar FROM users WHERE id = ?', [req.user.id]);
    await db.insert('discussfuzhuangshangpin', {
      refid, userid: req.user.id, nickname: user.nickname || req.user.username,
      avatar: user.avatar || '', content, rating
    });
    res.json({ code: 200, msg: '评论成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.delete('/delete/:id', adminMiddleware, async (req, res) => {
  try {
    await db.remove('discussfuzhuangshangpin', { id: req.params.id });
    res.json({ code: 200, msg: '删除成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

module.exports = router;
