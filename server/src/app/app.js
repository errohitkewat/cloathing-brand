import express from "express";

const app = express()
app.use(express.json());


app.get("/api/health", (req, res) => { 
    res.json({
        success: true,
        message: "Server ir running."
    })
})

export default app;