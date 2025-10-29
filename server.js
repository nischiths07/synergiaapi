const express = require('express');
const { v4: uuidv4 } = require('uuid');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});

// In-memory storage for bookings
const bookings = [];

// GET all bookings
app.get('/api/bookings', (req, res) => {
    res.json(bookings);
});

// POST create a new booking
app.post('/api/bookings', (req, res) => {
    const { name, email, eventName = 'Synergia' } = req.body;

    if (!name || !email) {
        return res.status(400).json({ message: 'Name and email are required' });
    }

    const newBooking = {
        id: uuidv4(),
        name,
        email,
        eventName,
        bookingDate: new Date().toISOString(),
        status: 'confirmed'
    };

    bookings.push(newBooking);
    res.status(201).json(newBooking);
});

// GET booking by ID
app.get('/api/bookings/:id', (req, res) => {
    const booking = bookings.find(b => b.id === req.params.id);
    
    if (!booking) {
        return res.status(404).json({ message: 'Booking not found' });
    }

    res.json(booking);
});

// PUT update booking
app.put('/api/bookings/:id', (req, res) => {
    const index = bookings.findIndex(b => b.id === req.params.id);
    
    if (index === -1) {
        return res.status(404).json({ message: 'Booking not found' });
    }

    const { name, email, eventName } = req.body;
    const updatedBooking = {
        ...bookings[index],
        name: name || bookings[index].name,
        email: email || bookings[index].email,
        eventName: eventName || bookings[index].eventName
    };

    bookings[index] = updatedBooking;
    res.json(updatedBooking);
});

// DELETE cancel booking
app.delete('/api/bookings/:id', (req, res) => {
    const index = bookings.findIndex(b => b.id === req.params.id);
    
    if (index === -1) {
        return res.status(404).json({ message: 'Booking not found' });
    }

    const cancelledBooking = bookings.splice(index, 1)[0];
    res.json({ message: 'Booking cancelled successfully', booking: cancelledBooking });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});