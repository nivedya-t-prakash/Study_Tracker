require('dotenv').config();
const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: process.env.DB_PASSWORD,
    database: 'study_tracker',
    allowPublicKeyRetrieval: true
});

db.connect((err) => {
    if (err) {
        console.log('Connection failed:', err);
    } else {
        console.log('MySQL connected successfully!');
    }
});

module.exports = db;