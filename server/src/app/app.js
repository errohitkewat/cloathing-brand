import express from "express";
import authRoutes from "../routes/auth.routes.js";
import cookieParser from "cookie-parser";


const app = express()
app.use(express.json());
app.use(cookieParser());


app.get("/api/health", (req, res) => { 
    res.json({
        success: true,
        message: "Server ir running."
    })
})


app.use("/api/auth", authRoutes);


export default app;

