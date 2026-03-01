import mongoose from "mongoose";

const generateAIImageSchema = new mongoose.Schema(
  {
    prompt: {
      type: String,
      required: true,
      trim: true,
    },
    photo: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const GenerateAIImage = mongoose.model("GenerateAIImage", generateAIImageSchema);

export default GenerateAIImage;
