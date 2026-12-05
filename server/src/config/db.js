import mongoose from "mongoose";
import { config } from "./config.js";


export const connectDb = () => { 
    try {
        mongoose.connect(config.MONGO_URI);
        console.log("MongoDb connected successfully.");
    }
    catch (error) {
        console.log("MongoDb connection failed!", error.message);
    }
}