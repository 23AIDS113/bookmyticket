import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

import movieRoutes from "./routes/movies.js";
import bookingRoutes from "./routes/bookings.js";

/* Load environment variables */
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGODB_URI;

/* Middlewares */
app.use(cors());
app.use(express.json());

/* Health check */
app.get("/", (req, res) => {
  res.send("BookMyShow clone API is running");
});

/* Routes */
app.use("/api/movies", movieRoutes);
app.use("/api/bookings", bookingRoutes);

/* MongoDB Connection */
mongoose
  .connect(MONGO_URI, {
    dbName: "bookmyshow",
  })
  .then(() => {
    console.log("✅ Connected to MongoDB Atlas");
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });
