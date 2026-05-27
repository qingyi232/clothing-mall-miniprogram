const router = require('express').Router();
const db = require('../db');
const { authMiddleware } = require('../middleware/auth');

router.get('/list', authMiddleware, async (req, res) => {
  try {
    const { tablename, type = '收藏' } = req.query;
    const where = { userid: req.user.id, type };
    if (tablename) where.tablename = tablename;
    const rows = await db.query(
      'SELECT * FROM storeup WHERE userid = ? AND type = ? ORDER BY id DESC',
      [req.user.id, type]
    );
    res.json({ code: 200, data: rows });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.post('/add', authMiddleware, async (req, res) => {
  try {
    const { refid, tablename, name, picture, type = '收藏' } = req.body;
    const existing = await db.queryOne(
      'SELECT id FROM storeup WHERE userid = ? AND refid = ? AND tablename = ? AND type = ?',
      [req.user.id, refid, tablename, type]
    );
    if (existing) return res.json({ code: 400, msg: '已收藏' });
    await db.insert('storeup', { userid: req.user.id, refid, tablename, name, picture, type });
    if (tablename === 'fuzhuangshangpin') {
      await db.pool.execute('UPDATE fuzhuangshangpin SET storeupnum = storeupnum + 1 WHERE id = ?', [refid]);
    }
    res.json({ code: 200, msg: '收藏成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.delete('/delete/:id', authMiddleware, async (req, res) => {
  try {
    const record = await db.queryOne('SELECT * FROM storeup WHERE id = ? AND userid = ?', [req.params.id, req.user.id]);
    if (record && record.tablename === 'fuzhuangshangpin') {
      await db.pool.execute('UPDATE fuzhuangshangpin SET storeupnum = GREATEST(storeupnum - 1, 0) WHERE id = ?', [record.refid]);
    }
    await db.remove('storeup', { id: req.params.id, userid: req.user.id });
    res.json({ code: 200, msg: '取消收藏' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.get('/check', authMiddleware, async (req, res) => {
  try {
    const { refid, tablename, type = '收藏' } = req.query;
    const existing = await db.queryOne(
      'SELECT id FROM storeup WHERE userid = ? AND refid = ? AND tablename = ? AND type = ?',
      [req.user.id, refid, tablename, type]
    );
    res.json({ code: 200, data: !!existing });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

module.exports = router;
