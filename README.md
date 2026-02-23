# 🌐 Frontend – Backend Assignment UI

## 📌 Overview

This is a simple React-based frontend application built to interact with the backend REST API.


## It provides:

```- User & Admin Login
- Registration
- Protected Dashboard
- Task CRUD Operations
- Role-based UI behavior
- Secure logout functionality
```
---

## 🛠 Tech Stack

```- React (Vite)
- Axios
- React Router
- Cookie-based authentication
```
---

## 🚀 Installation & Setup

Clone repository:
```bash
git clone https://github.com/satakshi003/frontend-Backend_assignment
cd frontend
npm install
npm run dev

Application runs at:

http://localhost:5173

🔗 Backend Requirement
Backend must be running at:
http://localhost:8000

CORS must allow:
http://localhost:5173

🔐 Features
Register new users
Login as User or Admin
Protected dashboard route
Display current user role
Admin-specific privileges handled by backend
Create, update, delete tasks
Logout (clears authentication cookies)

🧠 Authentication Flow
Login returns JWT tokens stored in httpOnly cookies
Dashboard is protected via backend verification
Role-based access handled securely on backend
Backend API available at:
https://github.com/satakshi003/Backend_Assignment
