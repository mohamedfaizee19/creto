import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "/api",
});

export const GenerateImageFromPrompt = async (data) =>
  API.post("/generateimage", data);

export const CreatePost = async (data) => API.post("/post", data);

export const GetPosts = async () => API.get("/post");
