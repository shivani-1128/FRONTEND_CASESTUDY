# Front-End Development Case Study (React + Express + SQLite MVC)

A minimal React.js + Express + SQLite MVC application demonstrating registration, login, logout, routing, form validation, Axios API integration, and Git workflow basics.

## Folder Structure (MVC)
```text
frontend-case-study/
├── frontend/                     # View (React + Vite + Axios)
│   └── src/
│       ├── api.js
│       ├── components/Navbar.jsx
│       └── pages/ (Register, Login, UserDetails, Welcome, ThankYou)
└── backend/                      # Express + SQLite API
    ├── server.js
    ├── config/db.js
    ├── models/userModel.js       # Model
    ├── controllers/authController.js # Controller
    └── routes/authRoutes.js      # Routes
```

## Flow
1. **Register Page (`/register`)** — Validates Full Name, Email, Password, and Confirm Password, calls `POST /api/auth/register`, and routes to Login.
2. **Login Page (`/`)** — Calls `POST /api/auth/login` to verify credentials against SQLite and routes to User Details.
3. **User Details Page (`/user-details`)** — Includes the `USER PORTFOLIO` navbar with user menu, validates Age (> 18), Phone Number (10 digits), Gender, City, and Hobbies, and routes to Welcome.
4. **Welcome Page (`/welcome`)** — Fetches sample user records from `https://jsonplaceholder.typicode.com/users` using Axios and renders them in a table (ID, Name, Username, Email, Phone, City). Clicking **Continue to Thank You** routes to Thank You.
5. **Thank You Page (`/thank-you`)** — Displays a personalized confirmation message with **User Details** and **Logout Application** (`POST /api/auth/logout`) buttons.

## Run Locally
Open two terminals:

**Terminal 1 — Backend (Express + SQLite on port 5000):**
```bash
cd backend
npm install
npm start
```

**Terminal 2 — Frontend (React + Vite on port 5173):**
```bash
cd frontend
npm install
npm run dev
```

## Basic Git Workflow (Branch, Pull, Push)
```bash
git status
git branch
git checkout -b feature/mvc-structure
git add .
git commit -m "Organize frontend and backend into separate folders"
git push -u origin feature/mvc-structure
git checkout main
git pull origin main
```
