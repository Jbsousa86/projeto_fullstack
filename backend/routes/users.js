const express = require("express");
const pool = require("../db");
const { v4: uuidv4 } = require("uuid");
const router = express.Router();

// Create User
router.post("/", async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ error: "Missing fields" });
    }

    try {
        const id = uuidv4();
        await pool.query(
            "INSERT INTO users (id, name, email, password) VALUES ($1, $2, $3, $4)",
            [id, name, email, password]
        );

        return res.status(201).json({ id, name, email });
    } catch (err) {
        console.error(err);
        if (err.code === "23505") {
            return res.status(409).json({ error: "Email already exists" });
        }
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

// Login (Session)
router.post("/session", async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: "Missing fields" });
    }

    try {
        const user = await pool.query("SELECT * FROM users WHERE email = $1", [email]);

        if (user.rows.length === 0 || user.rows[0].password !== password) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        return res.json({ id: user.rows[0].id, name: user.rows[0].name, email: user.rows[0].email });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

module.exports = router;
