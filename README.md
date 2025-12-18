## BookMyShow-style Ticket Booking (MERN, MongoDB Atlas)

This is a minimal BookMyShow-style application built with **Node/Express**, **MongoDB Atlas**, and a **React + Vite** frontend.

- **Backend** (`server`): Express API with MongoDB models for movies, showtimes, and bookings.
- **Frontend** (`client`): React SPA with a neat, modern UI to list movies, choose a showtime, and book tickets.

### 1. Prerequisites

- Node.js 18+ installed
- A MongoDB Atlas cluster and connection string

### 2. Configure MongoDB Atlas

1. In the root `server` folder, create a `.env` file:

```env
MONGO_URI=your-mongodb-atlas-connection-string
PORT=5000
```

2. Make sure the IP whitelist / network access in Atlas allows your machine.

### 3. Install dependencies

From the project root:

```bash
npm install
```

This will install dependencies for both `server` and `client` workspaces.

### 4. Run the backend

From the root:

```bash
npm run server
```

The API will start on `http://localhost:5000`.

Seed sample movies (one-time) with:

```bash
curl -X POST http://localhost:5000/api/movies/seed
```

### 5. Run the frontend

In a second terminal, from the root:

```bash
npm run client
```

The React app will start on `http://localhost:5173` and proxy `/api` to the backend.

### 6. Features

- **Browse movies**: See cards with poster, language, genre, and description.
- **Select showtime**: Pick a time/screen with live available seats and price.
- **Book tickets**: Enter name, email, seat count; booking is stored in MongoDB, and seats are decremented.


