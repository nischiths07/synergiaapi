import express from 'express';
import Booking from '../models/Booking.js';
import mongoose from 'mongoose';

const router = express.Router();

// Helper: validate Mongo ObjectId
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// 1 GET /api/bookings - Get all bookings
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// 2 POST /api/bookings - Create a new booking
router.post('/', async (req, res) => {
  try {
    const { name, email, event, ticketType } = req.body;
    // validation
    if (!name || !email || !event) {
      return res.status(400).json({ message: 'name, email and event are required' });
    }

    const booking = new Booking({ name, email, event, ticketType });
    await booking.save();
    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// 3 GET /api/bookings/:id - Get booking by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ message: 'Invalid booking id' });

    const booking = await Booking.findById(id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.status(200).json(booking);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// 4 PUT /api/bookings/:id - Update participant details
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ message: 'Invalid booking id' });

    const { name, email, event, ticketType } = req.body;
    if (email === '') return res.status(400).json({ message: 'email cannot be empty' });

    const updated = await Booking.findByIdAndUpdate(
      id,
      { $set: { name, email, event, ticketType } },
      { new: true, runValidators: true }
    );

    if (!updated) return res.status(404).json({ message: 'Booking not found' });
    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// 5 DELETE /api/bookings/:id - Delete/cancel booking
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ message: 'Invalid booking id' });

    const deleted = await Booking.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: 'Booking not found' });
    res.status(200).json({ message: 'Booking cancelled' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// 6 GET /api/bookings/search?email=xyz - Search booking by email
router.get('/search', async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ message: 'email query parameter is required' });

    const bookings = await Booking.find({ email: { $regex: `^${email}$`, $options: 'i' } });
    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// 7 GET /api/bookings/filter?event=Synergia - Filter by event
router.get('/filter', async (req, res) => {
  try {
    const { event } = req.query;
    if (!event) return res.status(400).json({ message: 'event query parameter is required' });

    const bookings = await Booking.find({ event: { $regex: event, $options: 'i' } });
    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

export default router;
