const router = require('express').Router();
const db = require('../db');
const { authMiddleware } = require('../middleware/auth');

router.get('/list', authMiddleware, async (req, res) => {
  try {
    const rows = await db.query('SELECT * FROM chargerecord WHERE userid = ? ORDER BY id DESC', [req.user.id]);
    res.json({ code: 200, data: rows });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.post('/add', authMiddleware, async (req, res) => {
  try {
    const { money } = req.body;
    if (!money || Number(money) <= 0) return res.json({ code: 400, msg: '充值金额无效' });
    const amount = Number(Number(money).toFixed(2));
    await db.insert('chargerecord', { userid: req.user.id, money: amount });
    await db.pool.execute('UPDATE users SET money = money + ? WHERE id = ?', [amount, req.user.id]);
    res.json({ code: 200, msg: '充值成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

module.exports = router;
