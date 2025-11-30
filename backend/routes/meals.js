const express = require("express");
const pool = require("../db");
const { v4: uuidv4 } = require("uuid");
const checkSessionId = require("../middlewares/checkSessionId");
const router = express.Router();

router.use(checkSessionId);

// Create Meal
router.post("/", async (req, res) => {
    const { name, description, date_time, is_on_diet } = req.body;

    if (!name || !date_time || is_on_diet === undefined) {
        return res.status(400).json({ error: "Missing fields" });
    }

    try {
        const id = uuidv4();
        await pool.query(
            "INSERT INTO meals (id, user_id, name, description, date_time, is_on_diet) VALUES ($1, $2, $3, $4, $5, $6)",
            [id, req.user.id, name, description, date_time, is_on_diet]
        );

        return res.status(201).json({ id, name, description, date_time, is_on_diet });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

// List Meals
router.get("/", async (req, res) => {
    try {
        const meals = await pool.query(
            "SELECT * FROM meals WHERE user_id = $1 ORDER BY date_time DESC",
            [req.user.id]
        );
        return res.json(meals.rows);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

// Get Single Meal
router.get("/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const meal = await pool.query(
            "SELECT * FROM meals WHERE id = $1 AND user_id = $2",
            [id, req.user.id]
        );

        if (meal.rows.length === 0) {
            return res.status(404).json({ error: "Meal not found" });
        }

        return res.json(meal.rows[0]);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

// Update Meal
router.put("/:id", async (req, res) => {
    const { id } = req.params;
    const { name, description, date_time, is_on_diet } = req.body;

    try {
        const meal = await pool.query(
            "SELECT * FROM meals WHERE id = $1 AND user_id = $2",
            [id, req.user.id]
        );

        if (meal.rows.length === 0) {
            return res.status(404).json({ error: "Meal not found" });
        }

        await pool.query(
            "UPDATE meals SET name = $3, description = $4, date_time = $5, is_on_diet = $6 WHERE id = $1 AND user_id = $2",
            [id, req.user.id, name, description, date_time, is_on_diet]
        );

        return res.status(204).send();
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

// Delete Meal
router.delete("/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const result = await pool.query(
            "DELETE FROM meals WHERE id = $1 AND user_id = $2",
            [id, req.user.id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ error: "Meal not found" });
        }

        return res.status(204).send();
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

// Metrics
router.get("/metrics/overview", async (req, res) => {
    try {
        const totalMeals = await pool.query(
            "SELECT COUNT(*) FROM meals WHERE user_id = $1",
            [req.user.id]
        );

        const mealsOnDiet = await pool.query(
            "SELECT COUNT(*) FROM meals WHERE user_id = $1 AND is_on_diet = true",
            [req.user.id]
        );

        const mealsOffDiet = await pool.query(
            "SELECT COUNT(*) FROM meals WHERE user_id = $1 AND is_on_diet = false",
            [req.user.id]
        );

        const allMeals = await pool.query(
            "SELECT is_on_diet FROM meals WHERE user_id = $1 ORDER BY date_time ASC",
            [req.user.id]
        );

        let bestSequence = 0;
        let currentSequence = 0;

        for (const meal of allMeals.rows) {
            if (meal.is_on_diet) {
                currentSequence++;
                if (currentSequence > bestSequence) {
                    bestSequence = currentSequence;
                }
            } else {
                currentSequence = 0;
            }
        }

        return res.json({
            totalMeals: parseInt(totalMeals.rows[0].count),
            totalMealsOnDiet: parseInt(mealsOnDiet.rows[0].count),
            totalMealsOffDiet: parseInt(mealsOffDiet.rows[0].count),
            bestSequence,
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

module.exports = router;
