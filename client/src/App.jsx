import React, { useEffect, useState } from "react";

const API_BASE = "/api";
const FALLBACK_POSTER =
  "https://images.pexels.com/photos/7991376/pexels-photo-7991376.jpeg?auto=compress&cs=tinysrgb&w=800";

// Pure demo data so the app works even if the backend / MongoDB are down
// Grouped by city so we can simulate location-based theatres.
const DEMO_CITIES = ["Bengaluru", "Mumbai", "Hyderabad", "Chennai", "Coimbatore"];

const DEMO_MOVIES = [
  {
    id: "demo1",
    title: "Inception",
    rating: 8.8,
    description: "A skilled thief enters dreams to steal secrets.",
    language: "English",
    genre: "Sci‑Fi",
    duration: "2h 28m",
    posterUrl:
      "https://m.media-amazon.com/images/I/51zUbui+gbL._AC_UF894,1000_QL80_.jpg",
    showtimes: [
      {
        id: "d1-1",
        time: "10:00 AM",
        date: "2025-12-18",
        theatre: "PVR Orion Mall, Bengaluru",
        screen: "Screen 1",
        price: 250,
        availableSeats: 40
      },
      {
        id: "d1-2",
        time: "6:00 PM",
        date: "2025-12-18",
        theatre: "INOX Mantri Square, Bengaluru",
        screen: "Screen 2",
        price: 300,
        availableSeats: 35
      }
    ]
  },
  {
    id: "demo2",
    title: "Interstellar",
    rating: 8.6,
    description: "A team travels through a wormhole in search of a new home.",
    language: "English",
    genre: "Adventure",
    duration: "2h 49m",
    posterUrl:
      "https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_UF894,1000_QL80_.jpg",
    showtimes: [
      {
        id: "d2-1",
        time: "1:00 PM",
        date: "2025-12-19",
        theatre: "PVR Phoenix Marketcity, Bengaluru",
        screen: "Screen 3",
        price: 280,
        availableSeats: 50
      },
      {
        id: "d2-2",
        time: "9:30 PM",
        date: "2025-12-19",
        theatre: "Cinepolis Nexus Mall, Bengaluru",
        screen: "Screen 1",
        price: 320,
        availableSeats: 30
      }
    ]
  },
  {
    id: "demo3",
    title: "Jawan",
    rating: 7.9,
    description: "A high-octane action thriller about justice and redemption.",
    language: "Hindi",
    genre: "Action",
    duration: "2h 49m",
    posterUrl:
      "https://m.media-amazon.com/images/I/71wvXqAQb7L._AC_UF894,1000_QL80_.jpg",
    showtimes: [
      {
        id: "d3-1",
        time: "11:15 AM",
        date: "2025-12-18",
        theatre: "PVR VR Bengaluru, Bengaluru",
        screen: "Audi 2",
        price: 220,
        availableSeats: 55
      },
      {
        id: "d3-2",
        time: "7:45 PM",
        date: "2025-12-18",
        theatre: "INOX Gopalan Mall, Bengaluru",
        screen: "Audi 1",
        price: 260,
        availableSeats: 28
      }
    ]
  },
  {
    id: "demo4",
    title: "Leo",
    rating: 7.6,
    description: "A café owner with a dark past is drawn back into a violent world.",
    language: "Tamil",
    genre: "Thriller",
    duration: "2h 44m",
    posterUrl:
      "https://m.media-amazon.com/images/I/71zm7WvyaVL._AC_UF894,1000_QL80_.jpg",
    showtimes: [
      {
        id: "d4-1",
        time: "9:30 AM",
        date: "2025-12-19",
        theatre: "PVR Vega City, Bengaluru",
        screen: "Screen 4",
        price: 210,
        availableSeats: 42
      },
      {
        id: "d4-2",
        time: "10:15 PM",
        date: "2025-12-19",
        theatre: "Cinepolis ETA Mall, Bengaluru",
        screen: "Screen 2",
        price: 270,
        availableSeats: 24
      }
    ]
  },
  {
    id: "demo5",
    title: "Animal",
    rating: 7.4,
    description: "A violent crime drama about a troubled father-son relationship.",
    language: "Hindi",
    genre: "Crime Drama",
    duration: "3h 21m",
    posterUrl:
      "https://m.media-amazon.com/images/I/81D3jGxwZyL._AC_UF894,1000_QL80_.jpg",
    showtimes: [
      {
        id: "d5-1",
        time: "12:00 PM",
        date: "2025-12-18",
        theatre: "PVR Phoenix Palladium, Mumbai",
        screen: "Audi 5",
        price: 300,
        availableSeats: 60
      },
      {
        id: "d5-2",
        time: "8:30 PM",
        date: "2025-12-18",
        theatre: "INOX R-City Mall, Mumbai",
        screen: "Audi 3",
        price: 340,
        availableSeats: 35
      }
    ]
  },
  {
    id: "demo6",
    title: "Dunki",
    rating: 7.0,
    description: "A comedy-drama about friends chasing their overseas dreams.",
    language: "Hindi",
    genre: "Comedy Drama",
    duration: "2h 41m",
    posterUrl:
      "https://m.media-amazon.com/images/I/71i8kGC4gdL._AC_UF894,1000_QL80_.jpg",
    showtimes: [
      {
        id: "d6-1",
        time: "10:30 AM",
        date: "2025-12-19",
        theatre: "PVR Icon Goregaon, Mumbai",
        screen: "Screen 2",
        price: 260,
        availableSeats: 48
      },
      {
        id: "d6-2",
        time: "6:45 PM",
        date: "2025-12-19",
        theatre: "Cinepolis Seawoods, Mumbai",
        screen: "Screen 1",
        price: 310,
        availableSeats: 32
      }
    ]
  },
  {
    id: "demo7",
    title: "Salaar",
    rating: 7.5,
    description: "A rugged gangster rises through the underworld to protect his city.",
    language: "Telugu",
    genre: "Action",
    duration: "2h 55m",
    posterUrl:
      "https://m.media-amazon.com/images/I/81BES+tsvZL._AC_UF894,1000_QL80_.jpg",
    showtimes: [
      {
        id: "d7-1",
        time: "1:15 PM",
        date: "2025-12-18",
        theatre: "PVR Nexus Mall, Hyderabad",
        screen: "Screen 2",
        price: 240,
        availableSeats: 52
      },
      {
        id: "d7-2",
        time: "9:00 PM",
        date: "2025-12-18",
        theatre: "INOX GVK One, Hyderabad",
        screen: "Screen 4",
        price: 280,
        availableSeats: 27
      }
    ]
  },
  {
    id: "demo8",
    title: "Hi Nanna",
    rating: 8.1,
    description: "An emotional family drama about a single father and his daughter.",
    language: "Telugu",
    genre: "Romantic Drama",
    duration: "2h 35m",
    posterUrl:
      "https://m.media-amazon.com/images/I/81p289DnZIL._AC_UF1000,1000_QL80_.jpg",
    showtimes: [
      {
        id: "d8-1",
        time: "11:00 AM",
        date: "2025-12-19",
        theatre: "Cinepolis Sarath City Mall, Hyderabad",
        screen: "Screen 3",
        price: 230,
        availableSeats: 45
      },
      {
        id: "d8-2",
        time: "7:00 PM",
        date: "2025-12-19",
        theatre: "PVR Hitech City, Hyderabad",
        screen: "Screen 2",
        price: 270,
        availableSeats: 24
      }
    ]
  },
  {
    id: "demo9",
    title: "Vikram",
    rating: 8.3,
    description: "A special agent hunts down a group of masked killers.",
    language: "Tamil",
    genre: "Action Thriller",
    duration: "2h 55m",
    posterUrl:
      "https://m.media-amazon.com/images/I/81x5V3nF5nL._AC_UF894,1000_QL80_.jpg",
    showtimes: [
      {
        id: "d9-1",
        time: "2:30 PM",
        date: "2025-12-18",
        theatre: "PVR Ampa Skywalk, Chennai",
        screen: "Audi 1",
        price: 230,
        availableSeats: 40
      },
      {
        id: "d9-2",
        time: "9:15 PM",
        date: "2025-12-18",
        theatre: "INOX Marina Mall, Chennai",
        screen: "Audi 3",
        price: 280,
        availableSeats: 25
      }
    ]
  },
  {
    id: "demo10",
    title: "Master",
    rating: 7.8,
    description: "A professor is sent to a juvenile school, where he clashes with a gangster.",
    language: "Tamil",
    genre: "Action Drama",
    duration: "2h 59m",
    posterUrl:
      "https://m.media-amazon.com/images/I/71Q1pJpKc2L._AC_UF894,1000_QL80_.jpg",
    showtimes: [
      {
        id: "d10-1",
        time: "11:00 AM",
        date: "2025-12-19",
        theatre: "KG Cinemas, Coimbatore",
        screen: "Screen 1",
        price: 200,
        availableSeats: 60
      },
      {
        id: "d10-2",
        time: "7:30 PM",
        date: "2025-12-19",
        theatre: "Fun Republic Mall, Coimbatore",
        screen: "Screen 2",
        price: 240,
        availableSeats: 32
      }
    ]
  }
];

function App() {
  const [currentPage, setCurrentPage] = useState("auth"); // "auth" | "booking"
  const [selectedCity, setSelectedCity] = useState(DEMO_CITIES[0]);
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedShowtime, setSelectedShowtime] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Simple local auth (demo only)
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState("login"); // "login" | "signup"
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    // Try API first; fall back to rich demo data
    const loadMovies = async () => {
      try {
        const res = await fetch(`${API_BASE}/movies`);
        if (!res.ok) throw new Error("API not available");
        const data = await res.json();
        setMovies(data);
      } catch {
        setMovies(DEMO_MOVIES);
      }
    };

    loadMovies();
    const stored = window.localStorage.getItem("bms_user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        // ignore parse error
      }
    }
  }, []);

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthError("");

    if (!authEmail || !authPassword || (authMode === "signup" && !authName)) {
      setAuthError("Please fill all required fields.");
      return;
    }

    const demoUser = {
      name: authMode === "signup" ? authName : "Guest User",
      email: authEmail
    };

    setUser(demoUser);
    window.localStorage.setItem("bms_user", JSON.stringify(demoUser));
    setAuthPassword("");
    setCurrentPage("booking");
  };

  const handleLogout = () => {
    setUser(null);
    window.localStorage.removeItem("bms_user");
    setCurrentPage("auth");
  };

  const toggleSeat = (seatId) => {
    setSelectedSeats((prev) =>
      prev.includes(seatId) ? prev.filter((s) => s !== seatId) : [...prev, seatId]
    );
  };

  const handleBook = async () => {
    if (!user) {
      setMessage("Please log in or sign up before booking tickets.");
      return;
    }

    if (!selectedMovie || !selectedShowtime || !name || !email || selectedSeats.length === 0) {
      setMessage("Please fill all details, select a showtime and choose seats.");
      return;
    }

    setLoading(true);
    const finalDate = bookingDate || selectedShowtime.date || "Today";
    const pricePerSeat = selectedShowtime.price;
    const total = pricePerSeat * selectedSeats.length;

    // If we have real Mongo-backed movie/showtime IDs, try to store booking in DB
    if (selectedMovie._id && selectedShowtime._id) {
      try {
        const res = await fetch(`${API_BASE}/bookings`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            movieId: selectedMovie._id,
            showtimeId: selectedShowtime._id,
            userName: name,
            userEmail: email,
            seats: selectedSeats.length
          })
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || "Booking API failed");
        }
        setMessage(
          `Booking confirmed and stored in database for ${selectedMovie.title} at ${selectedShowtime.time} on ${finalDate} in ${selectedShowtime.theatre}, ${selectedShowtime.screen}. Seats: ${selectedSeats.join(
            ", "
          )}. Total: ₹${data.totalPrice}.`
        );
        setSelectedSeats([]);
        setLoading(false);
        return;
      } catch (err) {
        console.warn("Booking API failed, using demo confirmation instead:", err);
      }
    }

    // Fallback: demo-only confirmation if API/DB not available
    setTimeout(() => {
      setMessage(
        `Demo booking confirmed for ${selectedMovie.title} at ${selectedShowtime.time} on ${finalDate} in ${selectedShowtime.theatre}, ${selectedShowtime.screen}. Seats: ${selectedSeats.join(
          ", "
        )}. Total: ₹${total}. (Not stored in DB)`
      );
      setSelectedSeats([]);
      setLoading(false);
    }, 600);
  };

  const renderAuthPage = () => (
    <main className="page auth-page">
      <div className="auth-hero">
        <h1>BookMyShow Clone</h1>
        <p>Sign in to discover movies and book tickets in your favourite theatres.</p>
      </div>
      <div className="auth-panel">
        <div className="auth-card auth-card-large">
          <form className="auth-form" onSubmit={handleAuthSubmit}>
            <div className="auth-header">
              <button
                type="button"
                className={`auth-tab ${authMode === "login" ? "active" : ""}`}
                onClick={() => {
                  setAuthMode("login");
                  setAuthError("");
                }}
              >
                Login
              </button>
              <button
                type="button"
                className={`auth-tab ${authMode === "signup" ? "active" : ""}`}
                onClick={() => {
                  setAuthMode("signup");
                  setAuthError("");
                }}
              >
                Sign up
              </button>
            </div>

            {authMode === "signup" && (
              <div className="field">
                <label>Full name</label>
                <input
                  value={authName}
                  onChange={(e) => setAuthName(e.target.value)}
                  placeholder="Enter your name"
                />
              </div>
            )}

            <div className="field">
              <label>Email</label>
              <input
                type="email"
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                placeholder="Enter your email"
              />
            </div>

            <div className="field">
              <label>Password</label>
              <input
                type="password"
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                placeholder="Any demo password"
              />
            </div>

            {authError && <p className="message">{authError}</p>}

            <button className="primary-btn" type="submit">
              {authMode === "login" ? "Login" : "Create account"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );

  const renderBookingPage = () => {
    const sourceMovies = movies && movies.length ? movies : DEMO_MOVIES;

    const filteredMovies = sourceMovies.filter((movie) => {
      if (!selectedCity) return true;
      if (!movie.showtimes || movie.showtimes.length === 0) return true;
      // If theatre info missing (e.g. backend data), don't hide the movie
      return movie.showtimes.some((st) => {
        if (!st.theatre || typeof st.theatre !== "string") return true;
        return st.theatre.includes(selectedCity);
      });
    });

    return (
      <main className="content booking-layout">
        <section className="movies-section">
          <div className="movies-header-row">
            <h2>Now Showing</h2>
            <div className="city-picker">
              <label>City</label>
              <select
                value={selectedCity}
                onChange={(e) => {
                  setSelectedCity(e.target.value);
                  setSelectedMovie(null);
                  setSelectedShowtime(null);
                  setSelectedSeats([]);
                  setMessage("");
                }}
              >
                {DEMO_CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="movie-grid">
            {filteredMovies.map((movie) => (
              <article
                key={movie._id || movie.id}
                className={`movie-card ${
                  selectedMovie &&
                  (selectedMovie._id || selectedMovie.id) === (movie._id || movie.id)
                    ? "selected"
                    : ""
                }`}
                onClick={() => {
                  setSelectedMovie(movie);
                  setSelectedShowtime(null);
                  setMessage("");
                }}
              >
                <img
                  src={movie.posterUrl || FALLBACK_POSTER}
                  alt={movie.title}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_POSTER;
                  }}
                />
                <div className="movie-info">
                  <h3>{movie.title}</h3>
                  <p className="meta">
                    ⭐ {movie.rating?.toFixed ? movie.rating.toFixed(1) : movie.rating} •{" "}
                    {movie.language} • {movie.genre} • {movie.duration}
                  </p>
                  <p className="description">{movie.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="booking-section">
        <div className="booking-header-row">
          <h2>Book Tickets</h2>
          {user && (
            <div className="auth-logged-in">
              <div>
                <div className="auth-greeting">Hi, {user.name}</div>
                <div className="auth-email">{user.email}</div>
              </div>
              <button className="secondary-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>

        {!selectedMovie ? (
          <p className="muted">Select a movie on the left to see showtimes and book seats.</p>
        ) : (
          <>
            <div className="showtimes">
              <h3>Showtimes for {selectedMovie.title}</h3>
              <div className="showtime-chips">
                {selectedMovie.showtimes.map((st) => (
                  <button
                    key={st._id || st.id}
                    className={`chip ${
                      selectedShowtime &&
                      (selectedShowtime._id || selectedShowtime.id) === (st._id || st.id)
                        ? "active"
                        : ""
                    }`}
                    onClick={() => {
                      setSelectedShowtime(st);
                      setSelectedSeats([]);
                    }}
                  >
                    <span>
                      {st.time} • {st.date}
                    </span>
                    <span className="chip-sub">
                      {st.theatre} • {st.screen} • ₹{st.price} • {st.availableSeats} seats
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {selectedShowtime && (
              <div className="seat-and-form">
                <div className="seat-section">
                  <h4>Select seats</h4>
                  <p className="muted small">
                    Tap to select seats. Max 10 per booking. This is demo seating only.
                  </p>
                  <div className="seat-grid">
                    {Array.from({ length: 5 }).map((_, rowIdx) => {
                      const rowLabel = String.fromCharCode(65 + rowIdx);
                      return (
                        <div className="seat-row" key={rowLabel}>
                          <span className="seat-row-label">{rowLabel}</span>
                          {Array.from({ length: 8 }).map((__, colIdx) => {
                            const seatId = `${rowLabel}${colIdx + 1}`;
                            const isSelected = selectedSeats.includes(seatId);
                            const disabled =
                              !isSelected && selectedSeats.length >= 10;
                            return (
                              <button
                                type="button"
                                key={seatId}
                                className={`seat ${isSelected ? "selected" : ""}`}
                                onClick={() => toggleSeat(seatId)}
                                disabled={disabled}
                              >
                                {colIdx + 1}
                              </button>
                            );
                          })}
                        </div>
                      );
                    })}
                    <div className="screen-indicator">SCREEN</div>
                  </div>
                </div>

                <div className="form">
                  <div className="field">
                    <label>Name</label>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                    />
                  </div>
                  <div className="field">
                    <label>Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                    />
                  </div>
                  <div className="field">
                    <label>Date</label>
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                    />
                  </div>
                  <p className="muted small">
                    Selected seats:{" "}
                    {selectedSeats.length ? selectedSeats.join(", ") : "None"}
                  </p>
                  <button
                    className="primary-btn"
                    disabled={loading}
                    onClick={handleBook}
                  >
                    {loading ? "Booking..." : "Book Now"}
                  </button>
                  {message && <p className="message">{message}</p>}
                </div>
              </div>
            )}
          </>
        )}
      </section>
    </main>
    );
  };

  return (
    <div className="app">
      <header className="navbar">
        <div className="logo" onClick={() => setCurrentPage("booking")}>
          BookMyShow Clone
        </div>
        <div className="nav-actions">
          {user ? (
            <button className="secondary-btn" onClick={() => setCurrentPage("booking")}>
              Go to booking
            </button>
          ) : (
            <button className="secondary-btn" onClick={() => setCurrentPage("auth")}>
              Login / Sign up
            </button>
          )}
        </div>
      </header>

      {currentPage === "auth" ? renderAuthPage() : renderBookingPage()}
    </div>
  );
}

export default App;


