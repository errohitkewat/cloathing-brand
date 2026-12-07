import UserModel from "../models/user.model.js"
import bcrypt from "bcryptjs";
import { generateTokens } from "../utils/auth.utils.js";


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
            httpONly: true,
        });


        await UserModel.findByIdAndUpdate(newUser._id, {
            refreshToken
        });
        
    
        res.status(201).json({
            success: true,
            message: "User registered",
            data: {
                user: {
                    name,
                    email,
                    phone,
                }
            },
            accessToken,
        })    
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Registration failed",
            error: error.message,
        })
    }
}

 