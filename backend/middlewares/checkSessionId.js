const pool = require("../db");

async function checkSessionId(req, res, next) {
    const userId = req.headers["user-id"];

    if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    try {
        const user = await pool.query("SELECT * FROM users WHERE id = $1", [userId]);

        if (user.rows.length === 0) {
            return res.status(401).json({ error: "Unauthorized" });
        }

        req.user = user.rows[0];
        next();
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Internal Server Error" });
    }
}

module.exports = checkSessionId;
