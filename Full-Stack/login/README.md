# Login & Authentication System (`login`)

[![Repository](https://img.shields.io/badge/GitHub-Public%20Repository-blue)](https://github.com/Pranjali-nandkar/login)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Backend-Express-339933?logo=node.js&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)

## Overview

Full-stack authentication and account recovery system built with HTML/CSS/TypeScript, Node.js, Express, MongoDB, and Nodemailer, supporting user registration, login, password strength validation, email-based password reset, and Passport Google OAuth 2.0 integration setup.

> **Original Repository:** [`Pranjali-nandkar/login`](https://github.com/Pranjali-nandkar/login)

---

## Problem Statement

Web applications need secure user onboarding and account recovery—including input validation, hashed password storage, and token-based email password resets—without relying on external hosted auth services.

---

## Features

- **User Registration & Login:** Validates required fields, enforces `@gmail.com` email format and password complexity (8+ characters with uppercase, lowercase, number, and symbol), and hashes passwords with `bcryptjs`.
- **Password Recovery Flow:** Forgot-password (`forgot-password.html`) and reset-password (`reset-password.html`) pages backed by Nodemailer email delivery and expiring reset tokens.
- **Session & OAuth Setup:** Express session middleware and `passport-google-oauth20` integration scaffolded in `server.ts`.
- **Responsive Multi-Page UI:** Styled login, registration, forgot-password, reset-password, and welcome screens.

---

## Screenshots

### Login Page
![Login Page 1](screenshots/login1.jpeg)
![Login Page 2](screenshots/login2.jpeg)

### Register Page
![Register Page](screenshots/login3.jpeg)

### Forgot Password & Reset Flow
![Forgot Password Page](screenshots/login4.jpeg)
![Password Reset Link Sent](screenshots/login5.jpeg)
![Reset Password Page](screenshots/loginpagereset.png)

### Welcome Page
![Welcome Page](screenshots/login8.jpeg)

---

## Technologies Used

- **Frontend:** HTML, CSS (`styles.css`), TypeScript / JavaScript (`main.ts`, `register.ts`, `forgot-password.js`, `reset-password.js`)
- **Backend:** Node.js, Express, TypeScript (`server.ts`), `express-session`, `passport`, `passport-google-oauth20`
- **Database & Security:** MongoDB (`mongoose`), `bcryptjs`, `cors`, `dotenv`
- **Email Service:** Nodemailer (`gmail` service transport)

---

## Implementation Details

- `server.ts` — Express backend connecting to MongoDB, configuring Nodemailer, defining the Mongoose `User` schema (`resetToken`, `resetTokenExpiry`), and serving static frontend pages.
- `index.html`, `register.html`, `forgot-password.html`, `reset-password.html`, `welcome.html` — Frontend views and client scripts.
- `tsconfig.json` — TypeScript configuration (`target: es6`, `module: commonjs`).
- `env.example` — Template environment configuration.

---

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `env.example` to `.env` and fill in your MongoDB and email settings:
   ```env
   MONGODB_URI=mongodb://localhost:27017/login-app
   PORT=3000
   EMAIL_USER=your_gmail_address@gmail.com
   EMAIL_PASS=your_gmail_app_password
   ```

3. **Compile TypeScript (if modifying `.ts` files) & run the server:**
   ```bash
   npx tsc
   npm start
   ```
   *(If `package.json` `main` points to `server.js`, ensure `server.ts` is compiled to `server.js` or run via `ts-node`.)*
