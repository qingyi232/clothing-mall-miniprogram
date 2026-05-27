const mysql = require('mysql2/promise');
const config = require('./config');

const pool = mysql.createPool({
  host: config.db.host,
  port: config.db.port,
  user: config.db.user,
  password: config.db.password,
  database: config.db.database,
  waitForConnections: true,
  connectionLimit: 10,
  charset: 'utf8mb4'
});

async function query(sql, params = []) {
  const [rows] = await pool.execute(sql, params);
  return rows;
}

async function queryOne(sql, params = []) {
  const rows = await query(sql, params);
  return rows[0] || null;
}

async function insert(table, data) {
  const keys = Object.keys(data);
  const values = Object.values(data);
  const placeholders = keys.map(() => '?').join(',');
  const sql = `INSERT INTO \`${table}\` (${keys.map(k => '`' + k + '`').join(',')}) VALUES (${placeholders})`;
  const [result] = await pool.execute(sql, values);
  return result;
}

async function update(table, data, where) {
  const setKeys = Object.keys(data).filter(k => k !== 'id');
  const setValues = setKeys.map(k => data[k]);
  const setClauses = setKeys.map(k => '`' + k + '` = ?').join(',');
  const whereKeys = Object.keys(where);
  const whereValues = whereKeys.map(k => where[k]);
  const whereClauses = whereKeys.map(k => '`' + k + '` = ?').join(' AND ');
  const sql = `UPDATE \`${table}\` SET ${setClauses} WHERE ${whereClauses}`;
  const [result] = await pool.execute(sql, [...setValues, ...whereValues]);
  return result;
}

async function remove(table, where) {
  const whereKeys = Object.keys(where);
  const whereValues = whereKeys.map(k => where[k]);
  const whereClauses = whereKeys.map(k => '`' + k + '` = ?').join(' AND ');
  const sql = `DELETE FROM \`${table}\` WHERE ${whereClauses}`;
  const [result] = await pool.execute(sql, whereValues);
  return result;
}

async function page(table, pageNum = 1, pageSize = 10, where = {}, orderBy = 'id DESC') {
  const offset = (pageNum - 1) * pageSize;
  let whereSql = '';
  const whereValues = [];
  const whereKeys = Object.keys(where);
  if (whereKeys.length > 0) {
    const clauses = whereKeys.map(k => {
      if (typeof where[k] === 'string' && where[k].includes('%')) {
        whereValues.push(where[k]);
        return '`' + k + '` LIKE ?';
      }
      whereValues.push(where[k]);
      return '`' + k + '` = ?';
    });
    whereSql = ' WHERE ' + clauses.join(' AND ');
  }
  const countSql = `SELECT COUNT(*) as total FROM \`${table}\`${whereSql}`;
  const dataSql = `SELECT * FROM \`${table}\`${whereSql} ORDER BY ${orderBy} LIMIT ? OFFSET ?`;
  const [countRows] = await pool.execute(countSql, whereValues);
  const total = countRows[0].total;
  const [rows] = await pool.execute(dataSql, [...whereValues, String(pageSize), String(offset)]);
  return { list: rows, total, pageNum, pageSize, pages: Math.ceil(total / pageSize) };
}

module.exports = { pool, query, queryOne, insert, update, remove, page };
