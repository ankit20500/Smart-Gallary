import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import imageRoutes from "./routes/imageRoutes.js";
import cors from "cors"; // ← Add this if not added

dotenv.config();

const app = express();

// Middleware
app.use(cors()); // ✅ Needed for frontend connection
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Test Route
app.get("/", (req, res) => {
  res.send("Smart Gallery API Running ");
});

// API Routes
app.use("/api/images", imageRoutes);

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);