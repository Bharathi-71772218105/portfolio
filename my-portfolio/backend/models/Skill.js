import mongoose from "mongoose";

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  level: String, // optional e.g., "Intermediate"
  order: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model("Skill", skillSchema);
