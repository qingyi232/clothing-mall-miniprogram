const router = require('express').Router();
const db = require('../db');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.get('/list', authMiddleware, async (req, res) => {
  try {
    const { page = 1, limit = 10, status, username } = req.query;
    if (req.user.role === '管理员') {
      let sql = 'SELECT o.*, u.username FROM orders o LEFT JOIN users u ON o.userid = u.id';
      const params = [];
      const conditions = [];
      if (status) { conditions.push('o.status = ?'); params.push(status); }
      if (username) { conditions.push('u.username LIKE ?'); params.push(`%${username}%`); }
      if (conditions.length) sql += ' WHERE ' + conditions.join(' AND ');
      sql += ' ORDER BY o.id DESC';
      const countSql = sql.replace('SELECT o.*, u.username', 'SELECT COUNT(*) as total');
      const [countRows] = await db.pool.execute(countSql, params);
      const offset = (Number(page) - 1) * Number(limit);
      sql += ` LIMIT ${Number(limit)} OFFSET ${offset}`;
      const [rows] = await db.pool.execute(sql, params);
      res.json({ code: 200, data: { list: rows, total: countRows[0].total, pageNum: Number(page), pageSize: Number(limit) } });
    } else {
      const where = { userid: req.user.id };
      if (status) where.status = status;
      const result = await db.page('orders', Number(page), Number(limit), where);
      res.json({ code: 200, data: result });
    }
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.post('/create', authMiddleware, async (req, res) => {
  try {
    const { items, addressId, type = 1, remark = '' } = req.body;
    const addr = addressId ? await db.queryOne('SELECT * FROM address WHERE id = ?', [addressId]) : null;
    const orderid = 'ORD' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 6).toUpperCase();
    for (const item of items) {
      await db.insert('orders', {
        orderid,
        userid: req.user.id,
        goodid: item.goodid,
        goodname: item.goodname,
        picture: item.picture || '',
        price: item.price,
        buynumber: item.buynumber,
        total: (item.price * item.buynumber).toFixed(2),
        address: addr ? addr.address : '',
        phone: addr ? addr.phone : '',
        consignee: addr ? addr.name : '',
        status: '待付款',
        type,
        remark
      });
    }
    res.json({ code: 200, data: { orderid }, msg: '下单成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.put('/pay', authMiddleware, async (req, res) => {
  try {
    const { orderid, type = 1 } = req.body;
    const orderItems = await db.query('SELECT * FROM orders WHERE orderid = ? AND userid = ?', [orderid, req.user.id]);
    if (!orderItems.length) return res.json({ code: 400, msg: '订单不存在' });
    const total = orderItems.reduce((s, o) => s + Number(o.total), 0);
    const user = await db.queryOne('SELECT * FROM users WHERE id = ?', [req.user.id]);
    if (type === 1) {
      if (Number(user.money) < total) return res.json({ code: 400, msg: '余额不足，请先充值' });
      await db.pool.execute('UPDATE users SET money = money - ?, jf = jf + ? WHERE id = ?', [total, total, req.user.id]);
    } else if (type === 2) {
      if (Number(user.jf) < total) return res.json({ code: 400, msg: '积分不足' });
      await db.pool.execute('UPDATE users SET jf = jf - ? WHERE id = ?', [total, req.user.id]);
    }
    await db.pool.execute('UPDATE orders SET status = ?, type = ? WHERE orderid = ?', ['已支付', type, orderid]);
    for (const item of orderItems) {
      await db.pool.execute('UPDATE fuzhuangshangpin SET xiaoliang = xiaoliang + ?, kucun = kucun - ? WHERE id = ?', [item.buynumber, item.buynumber, item.goodid]);
    }
    res.json({ code: 200, msg: '支付成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.put('/status', adminMiddleware, async (req, res) => {
  try {
    const { id, status } = req.body;
    await db.update('orders', { status }, { id });
    res.json({ code: 200, msg: '状态更新成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.delete('/delete/:id', authMiddleware, async (req, res) => {
  try {
    const where = { id: req.params.id };
    if (req.user.role !== '管理员') where.userid = req.user.id;
    await db.remove('orders', where);
    res.json({ code: 200, msg: '删除成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

module.exports = router;
