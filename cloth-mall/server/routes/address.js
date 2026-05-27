const router = require('express').Router();
const db = require('../db');
const { authMiddleware } = require('../middleware/auth');

router.get('/list', authMiddleware, async (req, res) => {
  try {
    const rows = await db.query('SELECT * FROM address WHERE userid = ? ORDER BY isdefault DESC, id DESC', [req.user.id]);
    res.json({ code: 200, data: rows });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.post('/add', authMiddleware, async (req, res) => {
  try {
    const { name, phone, address, isdefault } = req.body;
    if (!name || !phone || !address) return res.json({ code: 400, msg: '收货信息不完整' });
    if (isdefault) {
      await db.pool.execute('UPDATE address SET isdefault = 0 WHERE userid = ?', [req.user.id]);
    }
    await db.insert('address', { userid: req.user.id, name, phone, address, isdefault: isdefault ? 1 : 0 });
    res.json({ code: 200, msg: '添加成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.put('/update', authMiddleware, async (req, res) => {
  try {
    const { id, name, phone, address, isdefault } = req.body;
    if (isdefault) {
      await db.pool.execute('UPDATE address SET isdefault = 0 WHERE userid = ?', [req.user.id]);
    }
    await db.update('address', { name, phone, address, isdefault: isdefault ? 1 : 0 }, { id, userid: req.user.id });
    res.json({ code: 200, msg: '更新成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.delete('/delete/:id', authMiddleware, async (req, res) => {
  try {
    await db.remove('address', { id: req.params.id, userid: req.user.id });
    res.json({ code: 200, msg: '删除成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

module.exports = router;
