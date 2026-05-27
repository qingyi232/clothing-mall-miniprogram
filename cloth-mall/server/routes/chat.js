const router = require('express').Router();
const db = require('../db');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.get('/list', authMiddleware, async (req, res) => {
  try {
    const { userid } = req.query;
    const targetUser = req.user.role === '管理员' && userid ? userid : req.user.id;
    const rows = await db.query('SELECT * FROM chat WHERE userid = ? ORDER BY id ASC', [targetUser]);
    res.json({ code: 200, data: rows });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.post('/send', authMiddleware, async (req, res) => {
  try {
    const { content, userid } = req.body;
    if (!content) return res.json({ code: 400, msg: '消息不能为空' });
    const data = {
      userid: req.user.role === '管理员' && userid ? userid : req.user.id,
      content,
      role: req.user.role === '管理员' ? '管理员' : '用户'
    };
    if (req.user.role === '管理员') data.adminid = req.user.id;
    await db.insert('chat', data);
    res.json({ code: 200, msg: '发送成功' });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

router.get('/users', adminMiddleware, async (req, res) => {
  try {
    const rows = await db.query(
      'SELECT DISTINCT c.userid, u.username, u.nickname FROM chat c LEFT JOIN users u ON c.userid = u.id ORDER BY c.id DESC'
    );
    res.json({ code: 200, data: rows });
  } catch (e) {
    res.json({ code: 500, msg: e.message });
  }
});

module.exports = router;
