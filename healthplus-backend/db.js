// healthplus-backend/db.js

const mysql = require('mysql2/promise'); // Sử dụng promise-based để dễ dàng dùng async/await
require('dotenv').config();

// Tạo pool kết nối
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'Hoang2k1', // Thay đổi mật khẩu này
    database: process.env.DB_NAME || 'healthplus', // Tên database của bạn
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

/**
 * Hàm thực thi query
 * @param {string} sql - Câu lệnh SQL
 * @param {array} values - Các giá trị để tránh SQL Injection
 */
async function query(sql, values) {
    try {
        const [rows] = await pool.execute(sql, values);
        return rows;
    } catch (error) {
        console.error("Lỗi Query MySQL:", error);
        throw error;
    }
}

module.exports = {
    query
};

// **Quan trọng:** Bạn cần tạo bảng 'doctors' trong MySQL với các cột như 'id', 'email', 'passwordHash', 'name'.