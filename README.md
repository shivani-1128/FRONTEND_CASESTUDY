# Front-End Development Case Study

A minimal React.js application demonstrating routing, form validation, Axios API integration, and Git workflow basics.

## Flow
1. **Login Page (`/`)** — Validates email and password, then routes to User Details.
2. **User Details Page (`/user-details`)** — Validates Full Name, Email, and 10-digit Phone Number, then routes to Welcome.
3. **Welcome Page (`/welcome`)** — Fetches sample user records from `https://jsonplaceholder.typicode.com/users` using Axios and renders them in a table. Clicking **Finish** routes to Thank You.
4. **Thank You Page (`/thank-you`)** — Displays a confirmation message with a button back to Login.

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
git checkout -b feature/login-form

# 3. Stage and commit changes
git add .
git commit -m "Add login and user details pages"

# 4. Connect a remote repository (first time only)
git remote add origin <your-repo-url>

# 5. Push your branch to remote
git push -u origin feature/login-form

# 6. Pull the latest changes from main
git checkout main
git pull origin main
```
