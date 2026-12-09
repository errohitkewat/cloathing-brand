import jwt from "jsonwebtoken";
import { config } from "../config/config.js";


// Generates access token and refresh token
export const generateTokens = ({ userId, role }) => { 
    const accessToken = jwt.sign({ id: userId, role }, config.ACCESS_TOKEN_SECRET, { expiresIn: "15m" });
    const refreshToken = jwt.sign({ id: userId, role }, config.REFRESH_TOKEN_SECRET, { expiresIn: "7d" });

    return {
        accessToken, 
        refreshToken,
    }
}



// Reads the AccessToken and return the user id and role 
export const readAccessToken = (accessToken) => { 
    const decoded = jwt.verify(accessToken, config.ACCESS_TOKEN_SECRET);
    return decoded;
}


// Reads the RefreshToken and return the user id and role 
export const readRefreshToken = (refreshToken) => { 
    const decoded = jwt.verify(refreshToken, config.REFRESH_TOKEN_SECRET);
    return decoded;
}