import express from "express";
import Movie from "../models/Movie.js";

const router = express.Router();

// Get all movies
router.get("/", async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch movies" });
  }
});

// Seed some sample movies (for demo)
router.post("/seed", async (req, res) => {
  try {
    await Movie.deleteMany({});
    const sampleMovies = [
      {
        title: "Inception",
        description: "A skilled thief enters dreams to steal secrets.",
        language: "English",
        genre: "Sci-Fi",
        duration: "2h 28m",
        posterUrl:
          "https://m.media-amazon.com/images/I/51zUbui+gbL._AC_UF894,1000_QL80_.jpg",
        showtimes: [
          { time: "10:00 AM", screen: "Screen 1", price: 250, availableSeats: 40 },
          { time: "6:00 PM", screen: "Screen 2", price: 300, availableSeats: 35 }
        ]
      },
      {
        title: "Interstellar",
        description: "A team travels through a wormhole in search of a new home.",
        language: "English",
        genre: "Adventure",
        duration: "2h 49m",
        posterUrl:
          "https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_UF894,1000_QL80_.jpg",
        showtimes: [
          { time: "1:00 PM", screen: "Screen 3", price: 280, availableSeats: 50 },
          { time: "9:30 PM", screen: "Screen 1", price: 320, availableSeats: 30 }
        ]
      }
    ];
    const created = await Movie.insertMany(sampleMovies);
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ message: "Failed to seed movies" });
  }
});

export default router;


