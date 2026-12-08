import { config } from "../config/config.js";
import jwt from "jsonwebtoken";

export const authenticateUser = async (req, res, next) => { 
    try {
        const accessToken = req.headers.authorization?.split(" ")[1];

        if (!accessToken) { 
            return res.status(401).json({
                success: false,
                message: "Access token is required!",
            })
        }
        
        const decoded = jwt.verify(accessToken, config.ACCESS_TOKEN_SECRET);

        req.user = decoded;

        next();
    }
    catch (error) {
        return res.status(401).json({
            message: "Invalid or expired access token",
        })
    }
}