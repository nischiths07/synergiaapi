import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from "./config/db.js";
import bookingsRouter from './routes/bookings.js';

dotenv.config();

const app = express();
app.use(express.json());

// Connect to MongoDB
connectDB();

app.get('/', (req, res) => {
  res.send('Synergia Event Booking API');
});

// API routes
app.use('/api/bookings', bookingsRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));