# InternNinja — Internship Portal (`internship`)

[![Portfolio](https://img.shields.io/badge/All--Projects-Full--Stack-blue)](../../README.md)
[![React](https://img.shields.io/badge/Frontend-React%2019-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Build-Vite%207-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%20CSS%20v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

## Overview

Multi-role internship portal web application (`internninja`) built with React, Vite, React Router DOM, and Tailwind CSS, providing dedicated portals and dashboards for Students, Companies, and Admins.

> **Portfolio Location:** [`All-Projects/Full-Stack/internship`](.) (originally in `Pranjali-nandkar/Projects`)

---

## Problem Statement

Internship workflows involve three distinct user roles—students searching for roles, companies registering and posting internships, and administrators reviewing company registrations. InternNinja provides role-specific portals and approval workflows in a single responsive SPA.

---

## Features

- **Landing Portal (`LandingPage.jsx`):** Entry point allowing navigation to the Student Portal, Company Portal, or Admin Dashboard.
- **Student Portal (`UserRegister.jsx`, `UserLogin.jsx`, `UserDashboard.jsx`, `InternshipCard.jsx`):** Student registration, login, and internship browsing dashboard.
- **Company Portal (`CompanyRegister.jsx`, `CompanyLogin.jsx`, `CompanyDashboard.jsx`):** Company onboarding, authentication, and internship listing management.
- **Admin Dashboard (`AdminDashboard.jsx`):** Reviews company registrations stored in `localStorage` (`companyRegistrations`) with filtering (`all`, `pending`, `approved`, `rejected`) and approval/rejection status updates.

---

## Technologies Used

- **Frontend:** React 19, React Router DOM v7
- **Build Tool:** Vite 7
- **Styling:** Tailwind CSS v4, Custom CSS (`src/App.css`, `src/index.css`)
- **State Persistence:** Browser `localStorage`
- **Linting:** ESLint 9

---

## Implementation Details

- `src/App.jsx` — Configures `BrowserRouter` routes for `/`, `/company/*`, `/user/*`, and `/admin`.
- `src/components/` — Role-specific views (`LandingPage`, `User*`, `Company*`, `AdminDashboard`, `InternshipCard`).

---

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```
