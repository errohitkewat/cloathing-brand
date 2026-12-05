import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        min: [2, "Name must be 2 characters long"],
        max: [50, "Name can not be greater than 50 characters long"]
    },
    email: {
        type: String,
        required: true,
        unique: true,
        match: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        lowercase: true,
        trim: true,
    },
    phone: {
        type: String,
        match: /^[6-9]\d{9}$/,
    },
    passwordHash: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ["seller", "user"],
        default: "user",
    },
    refreshToken: {
        type: String
    }
}, { timestamps: true });


const UserModel = mongoose.model("user", userSchema);


export default UserModel;