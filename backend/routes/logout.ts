import { Router } from "express";

const logoutRoute = Router();

logoutRoute.post("/", (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({
                message: "Logout failed"
            });
        }

        res.clearCookie("connect.sid");

        return res.json({
            message: "Logout successful"
        });
    });
});

export default logoutRoute;