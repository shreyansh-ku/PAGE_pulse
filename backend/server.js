import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import analyzeRoutes from "./src/routes/analyzeroute.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST"],
  })
);

app.use(express.json());


app.use("/api", analyzeRoutes);

app.use(errorHandler);

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Page Pulse API is running 🚀"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});