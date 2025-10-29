# Synergia Event Booking API

A simple REST API built with Node.js and Express.js to manage event bookings for Synergia technical event.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The server will run on `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/bookings | Get all event bookings |
| POST | /api/bookings | Create a new booking |
| GET | /api/bookings/:id | Get booking by ID |
| PUT | /api/bookings/:id | Update participant details |
| DELETE | /api/bookings/:id | Cancel a booking |

## Request/Response Examples

### Create Booking (POST /api/bookings)
Request body:
```json
{
    "name": "John Doe",
    "email": "john@example.com",
    "eventName": "Synergia"
}
```

### Update Booking (PUT /api/bookings/:id)
Request body:
```json
{
    "name": "John Updated",
    "email": "johnupdated@example.com"
}
```

## Data Structure
Each booking contains:
- id (UUID)
- name
- email
- eventName
- bookingDate
- status