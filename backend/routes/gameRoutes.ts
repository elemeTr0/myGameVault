import express from "express";
import { getAccessToken } from "../src/igdb.js";

const router = express.Router();

router.get("/popularGames", async (req, res) => {
    try {
        const search = req.query.search;

        const token = await getAccessToken();

        const response = await fetch("https://api.igdb.com/v4/games", {
            method: "POST",
            headers: {
                "Client-ID": process.env.TWITCH_CLIENT_ID!,
                Authorization: `Bearer ${token}`,
                "Content-Type": "text/plain",
            },
            body: `
                    fields id, name, cover.image_id, rating, artworks.image_id, total_rating_count;
                    where total_rating_count > 10;
                    sort total_rating_count desc;
                    limit 20;
                `,
        });

        const games = await response.json();

        res.json(games);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to fetch games" });
    }
});

router.get("/search", async (req, res) => {
    try {
        const searchValue = String(req.query.q ?? "").trim();

        if (!searchValue) {
            return res.redirect("/popularGames");
        }

        const token = await getAccessToken();

        const safeSearch = searchValue
            .replace(/\\/g, "\\\\")
            .replace(/"/g, '\\"');

        const response = await fetch("https://api.igdb.com/v4/games", {
            method: "POST",
            headers: {
                "Client-ID": process.env.TWITCH_CLIENT_ID!,
                Authorization: `Bearer ${token}`,
                "Content-Type": "text/plain",
            },
            body: `
                fields id, name, cover.image_id, rating, artworks.image_id, total_rating_count;
                where name ~ *"${safeSearch}"*;
                sort total_rating_count desc;
                limit 20;
            `,
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("IGDB error:", errorText);
            return res.status(response.status).json({ error: errorText });
        }

        const games = await response.json();
        res.json(games);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to fetch games" });
    }
});

export default router;
