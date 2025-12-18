import mongoose from "mongoose";

const showtimeSchema = new mongoose.Schema({
  time: { type: String, required: true },
  screen: { type: String, required: true },
  price: { type: Number, required: true },
  availableSeats: { type: Number, required: true }
});

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    language: { type: String, required: true },
    genre: { type: String, required: true },
    duration: { type: String, required: true },
    posterUrl: { type: String, required: true },
    showtimes: [showtimeSchema]
  },
  { timestamps: true }
);

export default mongoose.model("Movie", movieSchema);


