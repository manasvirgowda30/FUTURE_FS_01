const express = require('express');
const path = require('path');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./database');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

/* ===== SERVE FRONTEND (correct path now) ===== */
app.use(express.static(path.join(__dirname, '../frontend')));

/* ===== FORCE LOAD index.html ===== */
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

/* ===== CONTACT API ===== */
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ error: "All fields are required" });
    }

    db.run(
        `INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)`,
        [name, email, message],
        function (err) {
            if (err) {
                console.error(err.message);
                return res.status(500).json({ error: "Database error" });
            }
            res.json({ message: "Message stored successfully" });
        }
    );
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
