const mysql = require("mysql2/promise");
require("dotenv").config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DNB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
});

module.exports=pool;