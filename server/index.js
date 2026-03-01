// server/index.js

import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";
import { getOpenRouterClient } from "./lib/openrouter.js";
import postRoutes from "./routes/post.js";
import generateAIImageRoutes from "./routes/generateAIImage.js";


dotenv.config(); // Load environment variables

const cloudinaryUrl = process.env.CLOUDINARY_URL;
if (cloudinaryUrl) {
  const parsedCloudinaryUrl = new URL(cloudinaryUrl);
  cloudinary.config({
    cloud_name: parsedCloudinaryUrl.hostname,
    api_key: decodeURIComponent(parsedCloudinaryUrl.username),
    api_secret: decodeURIComponent(parsedCloudinaryUrl.password),
    secure: true,
  });
} else {
  console.warn("CLOUDINARY_URL is not set");
}

const app = express();

// ---------------- MIDDLEWARE ----------------
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true }));

// ---------------- ROUTES ----------------
app.use("/api/post", postRoutes);
app.use("/api/generateimage", generateAIImageRoutes);
app.use("/api/v1/generate", generateAIImageRoutes);

// ---------------- DEFAULT ROUTE ----------------
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Hello GFG Developers!",
  });
});

// ---------------- GLOBAL ERROR HANDLER ----------------
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || "Something went wrong!";
  res.status(status).json({
    success: false,
    status,
    message,
  });
});

// ---------------- START SERVER FUNCTION ----------------
const startServer = async () => {
  try {
    // Connect to MongoDB first
    await mongoose.connect(process.env.MONGODB_URL);
    if (process.env.OPENROUTER_API_KEY) {
      getOpenRouterClient();
      console.log("OpenRouter client configured");
    } else {
      console.warn("OPENROUTER_API_KEY is not set");
    }

    console.log("MongoDB Connected");

    // Start Express server only after DB connects
    app.listen(8080, () => {
      console.log("Server started on port http://localhost:8080");
    });

  } catch (error) {
    console.error("DB connection failed:", error);
  }
};

// Call the function
startServer();
