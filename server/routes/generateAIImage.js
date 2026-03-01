import express from "express";
import { generateAIImage } from "../controllers/generateAIImage.js";

const router = express.Router();

router.post("/", generateAIImage);

export default router;
