module.exports = {
  port: 3001,
  db: {
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: 'root',
    database: 'cloth_mall_db'
  },
  jwt: {
    secret: 'cloth-mall-jwt-secret-2026',
    expiresIn: '7d'
  },
  uploadDir: './uploads'
};
