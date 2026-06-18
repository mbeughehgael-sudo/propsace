# PropSpace — Property Listing App

A full-stack real-time property listing web application built with React, Node.js/Express, and MongoDB.

## Tech Stack
- **Frontend:** React + Vite + Tailwind CSS
- **Backend:** Node.js + Express
- **Database:** MongoDB

## Features
- User registration & login with JWT authentication
- Salted & hashed passwords (bcrypt)
- Create, read, update, delete property listings
- Public browsing with city & price range filters
- Private "My Listings" dashboard
- Profile management (name, phone, avatar)
- Secure password change (verifies old password first)
- Protected routes (frontend & backend)
- Ownership enforcement on update/delete

## Project Structure

```
propspace/
├── backend/
│   ├── src/
│   │   ├── config/        # DB connection
│   │   ├── middleware/    # JWT auth middleware
│   │   ├── models/        # Mongoose schemas (User, Property)
│   │   ├── repositories/  # DB queries
│   │   ├── controllers/   # Business logic
│   │   └── routes/        # Express route definitions
│   ├── server.js
│   └── .env.example
└── frontend/
    └── src/
        ├── api/           # Axios instance with JWT interceptor
        ├── components/    # PropertyCard, FilterSidebar, InputField, Navbar
        ├── context/       # AuthContext (global auth state)
        └── pages/         # Home, Login, Register, MyListings, Profile, etc.
```

## Setup

### Prerequisites
- Node.js 18+
- MongoDB running locally (or a MongoDB Atlas URI)

### Backend
```bash
cd backend
cp .env.example .env    # fill in your MONGO_URI and JWT_SECRET
npm install
npm run dev             # runs on http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
npm run dev             # runs on http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/register | No | Register user |
| POST | /api/auth/login | No | Login |
| GET | /api/users/me | Yes | Get profile |
| PUT | /api/users/me | Yes | Update profile |
| PUT | /api/users/me/password | Yes | Change password |
| GET | /api/properties | No | Browse all (filterable) |
| GET | /api/properties/mine | Yes | My listings |
| GET | /api/properties/:id | No | Single property |
| POST | /api/properties | Yes | Create listing |
| PUT | /api/properties/:id | Yes (author only) | Update listing |
| DELETE | /api/properties/:id | Yes (author only) | Delete listing |
