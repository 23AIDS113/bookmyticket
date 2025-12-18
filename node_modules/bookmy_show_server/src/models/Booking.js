import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    movie: { type: mongoose.Schema.Types.ObjectId, ref: "Movie", required: true },
    showtimeId: { type: String, required: true },
    userName: { type: String, required: true },
    userEmail: { type: String, required: true },
    seats: { type: Number, required: true },
    totalPrice: { type: Number, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);


