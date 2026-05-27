const router = require('express').Router();
const db = require('../db');
const { authMiddleware } = require('../middleware/auth');

router.get('/list', authMiddleware, async (req, res) => {
  try {
    const rows = await db.query('SELECT * FROM cart WHERE userid = ? ORDER BY id DESC', [req.user.id]);
    res.json({ code: 200, data: rows });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.post('/add', authMiddleware, async (req, res) => {
  try {
    const { goodid, goodname, picture, price, buynumber } = req.body;
    const existing = await db.queryOne('SELECT * FROM cart WHERE userid = ? AND goodid = ?', [req.user.id, goodid]);
    if (existing) {
      await db.pool.execute('UPDATE cart SET buynumber = buynumber + ? WHERE id = ?', [buynumber || 1, existing.id]);
    } else {
      await db.insert('cart', { userid: req.user.id, goodid, goodname, picture, price, buynumber: buynumber || 1 });
    }
    res.json({ code: 200, msg: '已加入购物车' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.put('/update', authMiddleware, async (req, res) => {
  try {
    const { id, buynumber } = req.body;
    await db.update('cart', { buynumber }, { id, userid: req.user.id });
    res.json({ code: 200, msg: '更新成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.delete('/delete/:id', authMiddleware, async (req, res) => {
  try {
    await db.remove('cart', { id: req.params.id, userid: req.user.id });
    res.json({ code: 200, msg: '删除成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.delete('/clear', authMiddleware, async (req, res) => {
  try {
    await db.remove('cart', { userid: req.user.id });
    res.json({ code: 200, msg: '购物车已清空' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

module.exports = router;
