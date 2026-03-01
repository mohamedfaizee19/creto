import express from "express";
import { createPost, getAllPosts } from "../controllers/post.js";

const router = express.Router();

router.get("/", getAllPosts);
router.post("/", createPost);
router.get("/posts", getAllPosts);
router.post("/posts", createPost);

export default router;
