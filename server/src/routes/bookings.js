import express from "express";
import Booking from "../models/Booking.js";
import Movie from "../models/Movie.js";

const router = express.Router();

// Create a new booking
router.post("/", async (req, res) => {
  try {
    const { movieId, showtimeId, userName, userEmail, seats } = req.body;

    const movie = await Movie.findById(movieId);
    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    const showtime = movie.showtimes.id(showtimeId);
    if (!showtime) {
      return res.status(404).json({ message: "Showtime not found" });
    }

    if (seats > showtime.availableSeats) {
      return res
        .status(400)
        .json({ message: "Not enough seats available for this showtime" });
    }

    const totalPrice = seats * showtime.price;

    const booking = await Booking.create({
      movie: movie._id,
      showtimeId,
      userName,
      userEmail,
      seats,
      totalPrice
    });

    showtime.availableSeats -= seats;
    await movie.save();

    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: "Failed to create booking" });
  }
});

// Get bookings for debugging/demo
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find().populate("movie");
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
});

export default router;


