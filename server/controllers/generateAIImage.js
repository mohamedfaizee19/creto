import GenerateAIImage from "../models/generateAIImage.js";
import { createError } from "../error.js";
import { getOpenRouterClient } from "../lib/openrouter.js";

const imageUrlToBase64 = async (url) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Unable to fetch generated image URL");
  }

  const contentType = response.headers.get("content-type") || "image/png";
  const imageBuffer = Buffer.from(await response.arrayBuffer());
  return `data:${contentType};base64,${imageBuffer.toString("base64")}`;
};

export const generateAIImage = async (req, res, next) => {
  try {
    const { prompt } = req.body;

    if (!prompt || !prompt.trim()) {
      return next(createError(400, "Prompt is required"));
    }

    const openrouter = getOpenRouterClient();
    const result = await openrouter.images.generate({
      model: process.env.OPENROUTER_IMAGE_MODEL || "openai/gpt-image-1",
      prompt: prompt.trim(),
      size: "1024x1024",
      response_format: "b64_json",
    });

    const generated = result?.data?.[0];
    if (!generated) {
      return next(createError(502, "Image generation failed"));
    }

    let base64Image = generated.b64_json || "";
    if (!base64Image && generated.url) {
      const imageDataUrl = await imageUrlToBase64(generated.url);
      base64Image = imageDataUrl.split(",")[1];
    }

    if (!base64Image) {
      return next(createError(502, "No image returned by provider"));
    }

    const record = await GenerateAIImage.create({
      prompt: prompt.trim(),
      photo: `data:image/png;base64,${base64Image}`,
    });

    res.status(200).json({
      success: true,
      photo: base64Image,
      data: record,
    });
  } catch (error) {
    next(
      createError(
        error?.status || 500,
        error?.message || "Failed to generate AI image"
      )
    );
  }
};
