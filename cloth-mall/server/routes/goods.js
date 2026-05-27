const router = require('express').Router();
const db = require('../db');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.get('/list', async (req, res) => {
  try {
    const { page = 1, limit = 10, shangpinleixing, keyword, onshelves } = req.query;
    const where = {};
    if (shangpinleixing) where.shangpinleixing = shangpinleixing;
    if (onshelves) where.onshelves = onshelves;
    else where.onshelves = '已上架';
    let result;
    if (keyword) {
      const offset = (Number(page) - 1) * Number(limit);
      const [countRows] = await db.pool.execute(
        'SELECT COUNT(*) as total FROM fuzhuangshangpin WHERE onshelves = ? AND shangpinmingcheng LIKE ?',
        [where.onshelves || '已上架', `%${keyword}%`]
      );
      const [rows] = await db.pool.execute(
        'SELECT * FROM fuzhuangshangpin WHERE onshelves = ? AND shangpinmingcheng LIKE ? ORDER BY id DESC LIMIT ? OFFSET ?',
        [where.onshelves || '已上架', `%${keyword}%`, String(limit), String(offset)]
      );
      result = { list: rows, total: countRows[0].total, pageNum: Number(page), pageSize: Number(limit) };
    } else {
      result = await db.page('fuzhuangshangpin', Number(page), Number(limit), where);
    }
    res.json({ code: 200, data: result });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.get('/detail/:id', async (req, res) => {
  try {
    await db.pool.execute('UPDATE fuzhuangshangpin SET clicknum = COALESCE(clicknum, 0) + 1 WHERE id = ?', [req.params.id]);
    const good = await db.queryOne('SELECT * FROM fuzhuangshangpin WHERE id = ?', [req.params.id]);
    if (!good) return res.json({ code: 400, msg: '商品不存在' });
    res.json({ code: 200, data: good });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.get('/recommend', async (req, res) => {
  try {
    const rows = await db.query('SELECT * FROM fuzhuangshangpin WHERE onshelves = ? ORDER BY xiaoliang DESC LIMIT 6', ['已上架']);
    res.json({ code: 200, data: rows });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.post('/add', adminMiddleware, async (req, res) => {
  try {
    const data = req.body;
    await db.insert('fuzhuangshangpin', data);
    res.json({ code: 200, msg: '添加成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.put('/update', adminMiddleware, async (req, res) => {
  try {
    const { id, ...data } = req.body;
    if (!id) return res.json({ code: 400, msg: '缺少商品ID' });
    await db.update('fuzhuangshangpin', data, { id });
    res.json({ code: 200, msg: '更新成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.delete('/delete/:id', adminMiddleware, async (req, res) => {
  try {
    await db.remove('fuzhuangshangpin', { id: req.params.id });
    res.json({ code: 200, msg: '删除成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.put('/thumbsup/:id', authMiddleware, async (req, res) => {
  try {
    await db.pool.execute('UPDATE fuzhuangshangpin SET thumbsupnum = thumbsupnum + 1 WHERE id = ?', [req.params.id]);
    res.json({ code: 200, msg: '点赞成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

module.exports = router;
