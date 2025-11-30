const pool = require("./db");
const fs = require("fs");
const path = require("path");

const schemaPath = path.join(__dirname, "schema.sql");
const schemaSql = fs.readFileSync(schemaPath, "utf8");

(async () => {
    try {
        await pool.query(schemaSql);
        console.log("Database schema applied successfully!");
    } catch (err) {
        console.error("Error applying database schema:", err);
    } finally {
        await pool.end();
    }
})();
