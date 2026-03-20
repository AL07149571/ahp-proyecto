const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: 'mysql-38405ae1-ahp-db.b.aivencloud.com',
  port: 25747,
  user: 'avnadmin',
   password: process.env.AIVEN_PASSWORD, // contraseña de Aiven, manteniendo las comillas!
  database: 'defaultdb',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  ssl: {
    rejectUnauthorized: false
  }
});

module.exports = { pool };