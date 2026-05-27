const router = require('express').Router();
const db = require('../db');
const { adminMiddleware } = require('../middleware/auth');

router.get('/list', async (req, res) => {
  try {
    const { page = 1, limit = 10, typename } = req.query;
    const where = {};
    if (typename) where.typename = typename;
    const result = await db.page('news', Number(page), Number(limit), where);
    res.json({ code: 200, data: result });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.get('/detail/:id', async (req, res) => {
  try {
    await db.pool.execute('UPDATE news SET clicknum = clicknum + 1 WHERE id = ?', [req.params.id]);
    const news = await db.queryOne('SELECT * FROM news WHERE id = ?', [req.params.id]);
    if (!news) return res.json({ code: 400, msg: '资讯不存在' });
    res.json({ code: 200, data: news });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.get('/types', async (req, res) => {
  try {
    const rows = await db.query('SELECT * FROM newstype ORDER BY id');
    res.json({ code: 200, data: rows });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.post('/add', adminMiddleware, async (req, res) => {
  try {
    await db.insert('news', req.body);
    res.json({ code: 200, msg: '发布成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.put('/update', adminMiddleware, async (req, res) => {
  try {
    const { id, ...data } = req.body;
    await db.update('news', data, { id });
    res.json({ code: 200, msg: '更新成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.delete('/delete/:id', adminMiddleware, async (req, res) => {
  try {
    await db.remove('news', { id: req.params.id });
    res.json({ code: 200, msg: '删除成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

module.exports = router;
