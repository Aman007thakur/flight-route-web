const mysql = require("mysql2");

const db = mysql.createConnection({
host: "localhost",
user: "root",
password: "Zxcvbnm@mysqlaman7539",
database: "flightdb"
});

module.exports = db;