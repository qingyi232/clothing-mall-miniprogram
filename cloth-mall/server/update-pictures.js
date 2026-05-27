const db = require('./db');

const pictures = [
  { name: '简约纯棉T恤', picture: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop' },
  { name: '修身牛仔裤', picture: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop' },
  { name: '碎花连衣裙', picture: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=400&fit=crop' },
  { name: '羊毛大衣', picture: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=400&h=400&fit=crop' },
  { name: '运动休闲鞋', picture: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop' },
  { name: '真丝围巾', picture: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&h=400&fit=crop' },
  { name: '条纹衬衫', picture: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=400&fit=crop' },
  { name: '阔腿裤', picture: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=400&fit=crop' },
  { name: '卫衣连帽衫', picture: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop' },
  { name: '羽绒服', picture: 'https://images.unsplash.com/photo-1608063615781-e2ef8c73d114?w=400&h=400&fit=crop' },
];

async function run() {
  for (const item of pictures) {
    await db.pool.execute(
      'UPDATE fuzhuangshangpin SET picture = ? WHERE shangpinmingcheng = ?',
      [item.picture, item.name]
    );
    console.log(`Updated: ${item.name}`);
  }
  console.log('All pictures updated!');
  process.exit(0);
}

run().catch(e => { console.error(e); process.exit(1); });
