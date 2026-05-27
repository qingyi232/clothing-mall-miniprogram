const router = require('express').Router();
const db = require('../db');
const { adminMiddleware } = require('../middleware/auth');

router.get('/list', async (req, res) => {
  try {
    const rows = await db.query('SELECT * FROM classify ORDER BY id');
    res.json({ code: 200, data: rows });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.post('/add', adminMiddleware, async (req, res) => {
  try {
    await db.insert('classify', req.body);
    res.json({ code: 200, msg: '添加成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.put('/update', adminMiddleware, async (req, res) => {
  try {
    const { id, ...data } = req.body;
    await db.update('classify', data, { id });
    res.json({ code: 200, msg: '更新成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.delete('/delete/:id', adminMiddleware, async (req, res) => {
  try {
    await db.remove('classify', { id: req.params.id });
    res.json({ code: 200, msg: '删除成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

module.exports = router;
