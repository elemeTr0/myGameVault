import { Router } from "express";
import pool from "../src/db.js"

const profileRoute = Router();

profileRoute.get("/", async (req, res) => {
    if (!req.session.userId) {
        return res.status(401).json({
            message: "Not authenticated"
        });
    }

    const user = await pool.query(
        "SELECT id, username FROM users WHERE id = $1",
        [req.session.userId]
    );

    return res.json({
        user: user.rows[0]
    });
});
export default profileRoute;