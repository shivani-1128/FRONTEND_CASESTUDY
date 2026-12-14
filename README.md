# Front-End Development Case Study

A minimal React.js application demonstrating registration, login, routing, form validation, Axios API integration, and Git workflow basics.

## Flow
1. **Register Page (`/register`)** — Validates Full Name, Email, Password, and Confirm Password, stores the account in `localStorage`, and routes to Login.
2. **Login Page (`/`)** — Validates credentials against registered accounts and routes to User Details.
3. **User Details Page (`/user-details`)** — Includes the `CASESTUDY` navbar with user menu, validates Age (> 18), Phone Number (10 digits), Gender, and City (no numbers), and routes to Welcome.
4. **Welcome Page (`/welcome`)** — Fetches sample user records from `https://jsonplaceholder.typicode.com/users` using Axios and renders them in a table (ID, Name, Username, Email, Phone, City). Clicking **Continue to Thank You** routes to Thank You.
5. **Thank You Page (`/thank-you`)** — Displays a personalized confirmation message with **User Details** and **Logout Application** buttons.

## Run Locally
```bash
npm install
npm run dev
```

## Basic Git Workflow (Branch, Pull, Push)
```bash
# 1. Check current status and branch
git status
git branch

# 2. Create and switch to a new feature branch
git checkout -b feature/register-page

# 3. Stage and commit changes
git add .
git commit -m "Add register page and update user flow"

# 4. Connect a remote repository (first time only)
git remote add origin <your-repo-url>

# 5. Push your branch to remote
git push -u origin feature/register-page

# 6. Pull the latest changes from main
git checkout main
git pull origin main
```
