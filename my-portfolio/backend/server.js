// backend/server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// Existing routes
import projectRoutes from "./routes/projects.js";
import skillRoutes from "./routes/skills.js";
import contactRoutes from "./routes/contacts.js";
import feedbackRoutes from "./routes/feedback.js";

// New auth route
import authRoutes from "./routes/auth.js";

dotenv.config();
const app = express();

// ✅ Middleware
app.use(
  cors({
    origin: "http://localhost:3000", // frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);
app.use(express.json()); // Parse JSON requests

// ✅ MongoDB Connection
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/portfolioDB";

mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  });

// ✅ Routes
app.use("/api/projects", projectRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/feedback", feedbackRoutes);

// 🔑 Auth Routes (signup, login, JWT-protected profile)
app.use("/api/auth", authRoutes);

// ✅ Root Route
app.get("/", (req, res) => {
  res.send("🌍 Portfolio API running...");
});

// ✅ Error Handling Middleware
app.use((err, req, res, next) => {
  console.error("Error:", err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Server Error",
  });
});

// ✅ Server Listen
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running at http://localhost:${PORT}`)
);
