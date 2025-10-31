# Synergia Event Booking API (MongoDB + Express)

This project is an assignment to extend a Node.js & Express API to use MongoDB for storing event bookings.

Features
- MongoDB + Mongoose connection
- CRUD endpoints for bookings
- Search by email and filter by event

Getting started

1. Copy `.env.example` to `.env` and set `MONGO_URL`.

2. Install dependencies:

```powershell
cd mongodb
npm install
```

3. Run the server (development):

```powershell
npm run dev
```

API Endpoints

1. GET /api/bookings - Get all bookings
2. POST /api/bookings - Create a new booking
3. GET /api/bookings/:id - Get booking by ID
4. PUT /api/bookings/:id - Update participant details
5. DELETE /api/bookings/:id - Delete/cancel booking
6. GET /api/bookings/search?email=xyz - Search booking by email
7. GET /api/bookings/filter?event=Synergia - Filter bookings by event

Notes
- Do not commit real credentials. Use `.env` locally and keep it out of source control.
