import { readAccessToken } from "../utils/auth.utils.js";


export const authenticateUser = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Authentication token is required",
            });
        }

        const accessToken = authHeader.split(" ")[1];

        const decoded = readAccessToken(accessToken);
        req.user = decoded;

        next();
    }
    catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired access token",
        });
    }
};