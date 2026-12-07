import UserModel from "../models/user.model.js"
import bcrypt from "bcryptjs";
import { generateTokens } from "../utils/auth.utils.js";
import { config } from "../config/config.js";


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

