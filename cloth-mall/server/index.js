const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const config = require('./config');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const fs = require('fs');
if (!fs.existsSync(path.join(__dirname, 'uploads'))) {
  fs.mkdirSync(path.join(__dirname, 'uploads'), { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, 'uploads')),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/goods', require('./routes/goods'));
app.use('/api/cart', require('./routes/cart'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/address', require('./routes/address'));
app.use('/api/news', require('./routes/news'));
app.use('/api/storeup', require('./routes/storeup'));
app.use('/api/discuss', require('./routes/discuss'));
app.use('/api/classify', require('./routes/classify'));
app.use('/api/charge', require('./routes/charge'));
app.use('/api/chat', require('./routes/chat'));

app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.json({ code: 400, msg: '请选择文件' });
  const url = `http://localhost:${config.port}/uploads/${req.file.filename}`;
  res.json({ code: 200, data: url, msg: '上传成功' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ code: 500, msg: '服务器内部错误' });
});

app.listen(config.port, () => {
  console.log(`服装商城后端服务运行在 http://localhost:${config.port}`);
});
