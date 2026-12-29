require('dotenv').config();
const mysql = require('mysql2');

const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'study_tracker',
    ssl: process.env.DB_HOST ? {
    ca: require('fs').readFileSync(__dirname + '/ca.pem'),
    rejectUnauthorized: true
} : undefined
});

db.connect((err) => {
    if (err) {
        console.log('Connection failed:', err);
    } else {
        console.log('MySQL connected successfully!');
    }
});

module.exports = db;