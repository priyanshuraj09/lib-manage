const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const db = new sqlite3.Database('./database.sqlite');

// Initialize Database
db.serialize(() => {
    db.run("CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, username TEXT, password TEXT, role TEXT, status TEXT)");
    db.run("CREATE TABLE IF NOT EXISTS items (id INTEGER PRIMARY KEY, serial_no TEXT, type TEXT, name TEXT, author TEXT, category TEXT, status TEXT DEFAULT 'Available')");
    db.run("CREATE TABLE IF NOT EXISTS transactions (id INTEGER PRIMARY KEY, book_name TEXT, author TEXT, serial_no TEXT, issue_date TEXT, return_date TEXT, status TEXT)");

    // Prefill Credentials (Instruction #25)
    db.get("SELECT count(*) as count FROM users", (err, row) => {
        if (row.count === 0) {
            db.run("INSERT INTO users (username, password, role, status) VALUES ('admin', 'admin123', 'admin', 'Active')");
            db.run("INSERT INTO users (username, password, role, status) VALUES ('fresher', 'user123', 'user', 'Active')");
            console.log("DB Prefilled: admin/admin123 and fresher/user123");
        }
    });
});

// Login API
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    db.get("SELECT * FROM users WHERE username = ? AND password = ?", [username, password], (err, user) => {
        if (user) res.json({ success: true, user });
        else res.status(401).json({ success: false, message: "Invalid Credentials" });
    });
});

// Add Item (Instruction #19/27)
app.post('/api/add-item', (req, res) => {
    const { type, name, author, category } = req.body;
    const prefix = category.substring(0, 2).toUpperCase();
    const tCode = type === 'Book' ? 'B' : 'M';
    const serial = `${prefix}${tCode}${Math.floor(1000 + Math.random() * 9000)}`;

    db.run("INSERT INTO items (serial_no, type, name, author, category) VALUES (?,?,?,?,?)", 
    [serial, type, name, author, category], (err) => {
        if (err) res.status(500).json({ error: err.message });
        else res.json({ success: true, serial_no: serial });
    });
});

// Issue Book (Instruction #7/8: 15-day Logic)
app.post('/api/issue', (req, res) => {
    const { name, author, serial, issueDate } = req.body;
    let rDate = new Date(issueDate);
    rDate.setDate(rDate.getDate() + 15); 
    const returnDate = rDate.toISOString().split('T')[0];

    db.run("INSERT INTO transactions (book_name, author, serial_no, issue_date, return_date, status) VALUES (?,?,?,?,?,?)",
    [name, author, serial, issueDate, returnDate, 'Issued'], (err) => {
        if (err) res.status(500).json({ error: err.message });
        else res.json({ success: true, returnDate });
    });
});

// Reports API
app.get('/api/reports/books', (req, res) => {
    db.all("SELECT * FROM items", [], (err, rows) => res.json(rows));
});

app.listen(5000, () => console.log("Server running on port 5000"));