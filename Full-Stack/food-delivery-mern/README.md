# Food Delivery Web Application (MERN Stack)

[![Repository](https://img.shields.io/badge/GitHub-Public%20Repository-blue)](https://github.com/Pranjali-nandkar/food-delivery-mern)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Express](https://img.shields.io/badge/Backend-Express%205-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![React](https://img.shields.io/badge/Frontend-React%2019-61DAFB?logo=react&logoColor=black)](https://react.dev/)

## Overview

Full-stack MERN (MongoDB, Express.js, React.js, Node.js) food delivery web application featuring user authentication, restaurant and menu browsing, cart management, and order tracking.

> **Original Repository:** [`Pranjali-nandkar/food-delivery-mern`](https://github.com/Pranjali-nandkar/food-delivery-mern)

---

## Problem Statement

Migrating a relational food delivery workflow to a document-oriented MERN architecture enables flexible restaurant/menu documents, Mongoose schema validation, and seamless JSON API integration between a React SPA and Express backend.

---

## Features

- **User Signup & Login:** Password hashing with `bcrypt`, validation middleware (`backend/middleware/userValidation.js`), and JWT authentication (`backend/config/jwt.js`).
- **Restaurant & Menu Listings:** Browse restaurants and individual restaurant menus.
- **Cart & Order Flow:** Client-side cart management via `CartContext`, order placement, and order history views.
- **Protected Routes:** JWT-guarded endpoints and `ProtectedRoute` wrapper on React pages (`orders`, `restaurant-orders`, `profile`, `add-restaurant`).
- **Database Seeding:** Includes `backend/seed.js` for populating sample data.

---

## Technologies Used

- **Frontend:** React 19, React Router DOM v7, Axios, React Context API (`CartContext`), CSS
- **Backend:** Node.js, Express 5, Mongoose, `jsonwebtoken`, `bcrypt`, `email-validator`, `cors`, `dotenv`
- **Database:** MongoDB

---

## Implementation Details

- `backend/index.js` — Express API server running on port `5000` with CORS enabled for local development ports and routes mounted at `/api/auth`, `/api/user`, `/api/restaurants`, and `/api/orders`.
- `backend/config/db.js` — Mongoose connection helper using `MONGODB_URI`.
- `backend/models/` — Mongoose schemas (`userModel.js`, `restaurantModel.js`, `orderModel.js`).
- `backend/controllers/` & `backend/middleware/` — Request handlers and validation middleware.
- `frontend/src/` — React pages, components, and API service (`src/services/api.js`).
- `foodapp.sql` — Legacy SQL schema preserved from the original repository (not required for the MongoDB setup).

---

## Setup Instructions

1. **Configure backend environment variables:**
   Copy `backend/.env.example` to `backend/.env`:
   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/foodapp
   SECRET_TOKEN=your_jwt_secret_token
   ```

2. **Install dependencies:**
   ```bash
   cd backend
   npm install
   cd ../frontend
   npm install
   ```

3. **Run the application:**
   ```bash
   # Terminal 1 (backend on http://localhost:5000)
   cd backend
   npm start

   # Terminal 2 (frontend on http://localhost:3000)
   cd frontend
   npm start
   ```
