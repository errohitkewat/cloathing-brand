import UserModel from "../models/user.model.js"
import bcrypt from "bcryptjs";
import { generateTokens, readRefreshToken } from "../utils/auth.utils.js";



// Register User Controller
export const registerUser = async (req, res) => { 
    try {
        const { name, email, phone, password } = req.body;

        const isUserExists = await UserModel.findOne({ email });

        if (isUserExists) { 
            return res.status(400).json({
                success: false,
                message: "User already exists",
                errors: [{
                    path: "email",
                    message: "User already exists with this email",
                }]
            })
        }

        const newUser = await UserModel.create({
            name, 
            email,
            phone,
            passwordHash: await bcrypt.hash(password, 12),
        })

        const { accessToken, refreshToken } = generateTokens({
            userId: newUser._id,
            role: newUser.role,
        });


        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            sameSite: "strict",
            secure: false,
            // secure: config.NODE_ENV === "production", // before deployment 
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: "/"
        });


        await UserModel.findByIdAndUpdate(newUser._id, {
            refreshToken
        });

    
        res.status(201).json({
            success: true,
            message: "User registered",
            data: {
                user: {
                    id: newUser._id,
                    name: newUser.name,
                    email: newUser.email,
                    phone: newUser.phone,
                    role: newUser.role,
                }
            },
            accessToken,
        })    
    }
    catch (error) {
        if (error.code === 11000) { 
            return res.status(409).json({
                success: false,
                message: "User already exists",
            })
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}




// Login User Controller 
export const loginUser = async (req, res) => { 
    try {
        const { email, password } = req.body;

        const user = await UserModel.findOne({ email }).select("+passwordHash");

        if (!user) { 
            return res.status(400).json({
                success: false,
                message: "Invalid email or password!",
            })
        }

        const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

        if (!isPasswordValid) { 
            return res.status(400).json({
                success: false,
                message: "Invalid email or password!",
            })
        }

        const { accessToken, refreshToken } = generateTokens({ userId: user._id, role: user.role });

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            sameSite: "strict",
            secure: false,
            // secure: config.NODE_ENV === "production", // before deployment 
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: "/"
        })

        await UserModel.findByIdAndUpdate(user._id, {
            refreshToken,
        }, { runValidators: true });


        res.status(200).json({
            success: true,
            message: "User logged in successfully",
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role,
            },
            accessToken,
        })
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}




// Refresh Tokens Controller 
export const refreshTokens = async (req, res) => {
    try {
        const refreshToken = req.cookies?.refreshToken;

        if (!refreshToken) {
            return res.status(401).json({
                success: false,
                message: "Refresh token is required",
            });
        }

        const { id, role } = readRefreshToken(refreshToken);

        const user = await UserModel.findById(id).select("+refreshToken");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid refresh token",
            });
        }

        if (refreshToken !== user.refreshToken) {
            return res.status(401).json({
                success: false,
                message: "Invalid refresh token",
            });
        }

        const { accessToken, refreshToken: newRefreshToken } = generateTokens({ userId: user._id, role: user.role });

        await UserModel.findByIdAndUpdate(user._id, {
            refreshToken: newRefreshToken,
        })

        res.cookie("refreshToken", newRefreshToken, {
            httpOnly: true,
            sameSite: "strict",
            secure: false,
            // secure: config.NODE_ENV === "production",
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: "/",
        });

        return res.status(200).json({
            success: true,
            message: "Access token refreshed successfully",
            accessToken,
        });

    }
    catch (error) {
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                success: false,
                message: "Refresh token expired",
            });
        }

        if ( error.name === "JsonWebTokenError" || error.name === "NotBeforeError" ) {
            return res.status(401).json({
                success: false,
                message: "Invalid refresh token",
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};




// Me API
export const getMe = async (req, res) => { 
    try {
        const { id, role } = req.user;

        const user = await UserModel.findById(id);

        if (!user) { 
            return res.status(404).json({
                success: false,
                message: "User not found",
            })
        }

        return res.status(200).json({
            success: true,
            message: "User profile fetched successfully",
            data: {
                user,
            },
        })
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}




// logout API
export const logoutUser = async (res, res) => { 
    try {
        
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
}