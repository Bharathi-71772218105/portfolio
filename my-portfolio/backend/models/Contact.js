import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model("Contact", contactSchema);
