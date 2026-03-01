import Post from '../models/post.js';
import {createError} from"../error.js";
import{ v2 as cloudinary } from 'cloudinary';

export const getAllPosts = async (req,res,next)=> {
    try {
        const posts = await Post.find({});
        res.status(200).json({
            success: true,
            data: posts,
        });
    } catch (error) {
        next(createError(500, "Failed to fetch posts"));
    }
};

export const createPost = async (req,res,next) => {
    try {
        const {name, prompt, photo} = req.body;
        const photoUrl = await cloudinary.uploader.upload(photo);
        const newPost = await Post.create({
            name,
            prompt, 
            photo: photoUrl.url,
        });
        res.status(201).json({
            success: true,
            data: newPost,
        });
    } catch (error) {
        next(createError(500, "Failed to create post"));
    }
};
