import { getAccessToken } from "../src/igdb.js";

import { Router } from "express";
import pool from "../src/db.js";

const userGames = Router();

userGames.get("/", async (req, res) => {
    try {
        const userId = req.session.userId;

        if (!userId) {
            return res.status(401).json({
                message: "You must be logged in",
            });
        }

        // Get saved games from PostgreSQL
        const result = await pool.query(
            `SELECT game_id, status
             FROM user_games
             WHERE user_id = $1`,
            [userId],
        );

        if (result.rows.length === 0) {
            return res.json([]);
        }

        // Get IGDB access token
        const token = await getAccessToken();

        // Get game IDs
        const gameIds = result.rows.map((game) => game.game_id);

        // Request games from IGDB
        const igdbResponse = await fetch("https://api.igdb.com/v4/games", {
            method: "POST",
            headers: {
                "Client-ID": process.env.TWITCH_CLIENT_ID!,
                Authorization: `Bearer ${token}`,
                "Content-Type": "text/plain",
            },
            body: `
                    fields id, name, rating, cover.image_id;
                    where id = (${gameIds.join(",")});
                `,
        });

        if (!igdbResponse.ok) {
            throw new Error("Failed to fetch games from IGDB");
        }

        const igdbGames = await igdbResponse.json();

        // Attach each game's saved status
        const gamesWithStatus = igdbGames.map((game: any) => {
            const savedGame = result.rows.find(
                (saved) => Number(saved.game_id) === game.id,
            );

            return {
                ...game,
                status: savedGame?.status,
            };
        });

        res.json(gamesWithStatus);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error",
        });
    }
});

userGames.post("/", async (req, res) => {
    try {
        const userId = req.session.userId;
        const { gameId, status } = req.body;

        if (!userId) {
            return res.status(401).json({
                message: "You must be logged in",
            });
        }

        const validStatuses = ["finished", "dropped", "want_to_play"];

        if (!gameId || !validStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid game ID or status",
            });
        }

        await pool.query(
            `INSERT INTO user_games (user_id, game_id, status)
             VALUES ($1, $2, $3)
             ON CONFLICT (user_id, game_id)
             DO UPDATE SET status = EXCLUDED.status`,
            [userId, gameId, status],
        );

        res.status(200).json({
            message: "Game status updated successfully",
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error",
        });
    }
});

export default userGames;
